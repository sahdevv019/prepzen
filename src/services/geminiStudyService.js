import { GoogleGenAI } from '@google/genai';

// Ordered from primary balanced model to fast high-throughput Flash-Lite fallbacks
const GEMINI_MODELS = [
  'gemini-3.8-flash',
  'gemini-3.6-flash',
  'gemini-3.5-flash-lite',
];

const PRIMARY_RETRY_DELAY_MS = 2000;
const FALLBACK_SWITCH_DELAY_MS = 1200;

const NOTES_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    summary: { type: 'string' },
    sections: {
      type: 'array',
      minItems: 2,
      maxItems: 6,
      items: {
        type: 'object',
        properties: {
          heading: { type: 'string' },
          points: {
            type: 'array',
            minItems: 2,
            maxItems: 6,
            items: { type: 'string' },
          },
          example: { type: 'string' },
        },
        required: ['heading', 'points'],
      },
    },
    definitions: {
      type: 'array',
      minItems: 2,
      maxItems: 6,
      items: {
        type: 'object',
        properties: {
          term: { type: 'string' },
          definition: { type: 'string' },
        },
        required: ['term', 'definition'],
      },
    },
  },
  required: ['title', 'summary', 'sections', 'definitions'],
};

const QUIZ_SCHEMA = {
  type: 'array',
  minItems: 5,
  maxItems: 5,
  items: {
    type: 'object',
    properties: {
      question: { type: 'string' },
      options: {
        type: 'array',
        minItems: 4,
        maxItems: 4,
        items: { type: 'string' },
      },
      correctIndex: { type: 'integer', minimum: 0, maximum: 3 },
      explanation: { type: 'string' },
    },
    required: ['question', 'options', 'correctIndex', 'explanation'],
  },
};

const FLASHCARDS_SCHEMA = {
  type: 'array',
  minItems: 6,
  maxItems: 8,
  items: {
    type: 'object',
    properties: {
      front: { type: 'string' },
      back: { type: 'string' },
    },
    required: ['front', 'back'],
  },
};

function buildStudyKitSchema(outputs) {
  const properties = {};
  const required = [];

  if (outputs.notes) {
    properties.notes = NOTES_SCHEMA;
    required.push('notes');
  }
  if (outputs.quiz) {
    properties.quiz = QUIZ_SCHEMA;
    required.push('quiz');
  }
  if (outputs.flashcards) {
    properties.flashcards = FLASHCARDS_SCHEMA;
    required.push('flashcards');
  }

  return {
    type: 'object',
    properties,
    required,
  };
}

function getConfiguredApiKeys() {
  const primary = import.meta.env.VITE_GEMINI_API_KEY?.trim() || '';
  const backup = import.meta.env.VITE_GEMINI_API_KEY_BACKUP?.trim() || '';

  const keys = [];
  if (primary) keys.push(primary);
  if (backup && backup !== primary) keys.push(backup);

  if (!keys.length) {
    const err = new Error(
      'Missing Gemini API key. Copy .env.example to .env, add VITE_GEMINI_API_KEY=your_key, and restart the Vite dev server.'
    );
    err.code = 'MISSING_API_KEY';
    throw err;
  }

  return keys;
}

function isTransient503Error(error) {
  const status = error?.status || error?.statusCode;
  const lower = String(error?.message || '').toLowerCase();
  return (
    status === 503 ||
    lower.includes('503') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('overloaded')
  );
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Executes a Gemini interaction using the primary API key and primary model first.
 * Retries transiently with gentle backoff on 503 high-demand errors, falls back
 * across secondary Flash models, and falls back to VITE_GEMINI_API_KEY_BACKUP if set.
 */
async function executeInteractionWithFallback(requestPayload) {
  const apiKeys = getConfiguredApiKeys();
  let lastError;

  for (let keyIdx = 0; keyIdx < apiKeys.length; keyIdx += 1) {
    const ai = new GoogleGenAI({ apiKey: apiKeys[keyIdx], apiVersion: 'v1beta' });

    for (let modelIdx = 0; modelIdx < GEMINI_MODELS.length; modelIdx += 1) {
      const model = GEMINI_MODELS[modelIdx];
      const maxAttempts = modelIdx === 0 ? 2 : 1;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        try {
          return await ai.interactions.create({
            ...requestPayload,
            model,
          });
        } catch (error) {
          lastError = error;

          if (!isTransient503Error(error)) {
            // Non-503 errors (e.g. 429 quota or 401/403 auth) are key/request-level;
            // skip remaining models for this key and move directly to backup key.
            modelIdx = GEMINI_MODELS.length;
            break;
          }

          if (attempt < maxAttempts) {
            await sleep(PRIMARY_RETRY_DELAY_MS);
            continue;
          }

          const hasMoreModels = modelIdx < GEMINI_MODELS.length - 1;
          const hasBackupKey = keyIdx < apiKeys.length - 1;
          if (hasMoreModels || hasBackupKey) {
            await sleep(FALLBACK_SWITCH_DELAY_MS);
          }
        }
      }
    }
  }

  throw lastError;
}

function buildInputPayload(source, instructionText) {
  if (source.kind === 'image') {
    return [
      { type: 'text', text: instructionText },
      {
        type: 'image',
        data: source.base64Data,
        mime_type: source.mimeType,
      },
    ];
  }

  return [
    {
      type: 'text',
      text: `${instructionText}\n\n--- STUDY MATERIAL START ---\n${source.text}\n--- STUDY MATERIAL END ---`,
    },
  ];
}

function parseJsonResponse(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Gemini returned an empty response. Please try again.');
  }

  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    throw new Error(
      'Could not parse structured JSON from Gemini. Please try generating again.'
    );
  }
}

function normalizeNotes(notes, noteMode) {
  return {
    mode: noteMode,
    title: String(notes?.title || 'Study Notes').trim(),
    summary: String(notes?.summary || '').trim(),
    sections: Array.isArray(notes?.sections)
      ? notes.sections.map((section) => ({
          heading: String(section?.heading || 'Key Concept').trim(),
          points: Array.isArray(section?.points)
            ? section.points.map((p) => String(p).trim()).filter(Boolean)
            : [],
          example: section?.example ? String(section.example).trim() : '',
        }))
      : [],
    definitions: Array.isArray(notes?.definitions)
      ? notes.definitions.map((item) => ({
          term: String(item?.term || '').trim(),
          definition: String(item?.definition || '').trim(),
        }))
      : [],
  };
}

function normalizeStudyKit(parsed, noteMode, outputs) {
  const result = {};

  if (outputs.notes) {
    const notes = normalizeNotes(parsed?.notes, noteMode);
    if (!notes.sections.length) {
      throw new Error(
        'Generated notes were incomplete. Please try again with clearer study material.'
      );
    }
    result.notes = notes;
  }

  if (outputs.quiz) {
    const quiz = Array.isArray(parsed?.quiz)
      ? parsed.quiz.slice(0, 5).map((q, index) => {
          const options = Array.isArray(q?.options)
            ? q.options.slice(0, 4).map((opt) => String(opt).trim())
            : [];
          const rawIndex = Number(q?.correctIndex);
          const correctIndex =
            Number.isInteger(rawIndex) && rawIndex >= 0 && rawIndex < options.length
              ? rawIndex
              : 0;

          return {
            id: `q-${index + 1}`,
            question: String(q?.question || '').trim(),
            options,
            correctIndex,
            explanation: String(q?.explanation || '').trim(),
          };
        })
      : [];

    if (!quiz.length) {
      throw new Error(
        'Generated MCQ questions were incomplete. Please try again.'
      );
    }
    result.quiz = quiz;
  }

  if (outputs.flashcards) {
    const flashcards = Array.isArray(parsed?.flashcards)
      ? parsed.flashcards.slice(0, 8).map((card, index) => ({
          id: `card-${index + 1}`,
          front: String(card?.front || '').trim(),
          back: String(card?.back || '').trim(),
        }))
      : [];

    if (!flashcards.length) {
      throw new Error(
        'Generated flashcards were incomplete. Please try again.'
      );
    }
    result.flashcards = flashcards;
  }

  return result;
}

function mapFriendlyGeminiError(error) {
  if (error?.code === 'MISSING_API_KEY') {
    return error;
  }

  const status = error?.status || error?.statusCode;
  const rawMessage = String(error?.message || '');
  const lower = rawMessage.toLowerCase();

  if (isTransient503Error(error)) {
    return new Error(
      'Gemini is currently experiencing high demand (503). Please wait a few seconds and try again.'
    );
  }

  if (
    status === 429 ||
    lower.includes('429') ||
    lower.includes('quota') ||
    lower.includes('rate limit') ||
    lower.includes('resource_exhausted')
  ) {
    return new Error(
      'Gemini free-tier rate limit reached (429). Please wait 30–60 seconds and try again.'
    );
  }

  if (
    status === 401 ||
    status === 403 ||
    lower.includes('api key') ||
    lower.includes('permission_denied') ||
    lower.includes('unauthenticated')
  ) {
    return new Error(
      'Your Gemini API key appears invalid or unauthorized. Check VITE_GEMINI_API_KEY (and optional VITE_GEMINI_API_KEY_BACKUP) in your .env file and restart the dev server.'
    );
  }

  if (
    lower.includes('failed to fetch') ||
    lower.includes('network') ||
    lower.includes('offline')
  ) {
    return new Error(
      'Network error while contacting Gemini. Check your internet connection and try again.'
    );
  }

  return new Error(
    rawMessage || 'Something went wrong while generating your Study Kit.'
  );
}

/**
 * Generates only the requested Study Kit outputs (notes, quiz, flashcards) in one call.
 */
export async function generateStudyKit({
  source,
  noteMode = 'quick',
  outputs = { notes: true, quiz: true, flashcards: true },
}) {
  const selected = {
    notes: Boolean(outputs?.notes),
    quiz: Boolean(outputs?.quiz),
    flashcards: Boolean(outputs?.flashcards),
  };

  if (!selected.notes && !selected.quiz && !selected.flashcards) {
    throw new Error('Select at least one output to create.');
  }

  const parts = [];
  if (selected.notes) {
    const depthInstruction =
      noteMode === 'detailed'
        ? 'Write Detailed Notes with thorough bullet points (4–6 per section), examples, and definitions.'
        : 'Write concise Short Notes (Quick Revision): crisp bullet points (2–4 per section), brief examples, and key definitions.';
    parts.push(
      `notes: structured title, short summary, 3–5 sections (heading, points, example), and 3–5 definitions. ${depthInstruction}`
    );
  }
  if (selected.quiz) {
    parts.push(
      'quiz: exactly 5 multiple-choice questions, each with 4 options, correctIndex (0-3), and a brief explanation.'
    );
  }
  if (selected.flashcards) {
    parts.push(
      'flashcards: 6 to 8 active-recall flashcards (front: question/term, back: concise answer).'
    );
  }

  const prompt = [
    'Generate the requested study outputs grounded strictly in the provided material.',
    ...parts,
    'Do not invent facts outside the provided material.',
  ].join('\n');

  try {
    const interaction = await executeInteractionWithFallback({
      system_instruction:
        'You are PREPZEN, an accurate academic tutor. Stay strictly grounded in the provided PDF text, image, or study text. Return valid JSON matching the requested schema.',
      input: buildInputPayload(source, prompt),
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: buildStudyKitSchema(selected),
      },
      store: false,
    });

    const parsed = parseJsonResponse(interaction.output_text);
    return normalizeStudyKit(parsed, noteMode, selected);
  } catch (error) {
    throw mapFriendlyGeminiError(error);
  }
}

/**
 * Regenerates only Smart Notes when switching between Quick Revision and Detailed Notes.
 */
export async function regenerateSmartNotes({ source, noteMode = 'detailed' }) {
  const depthInstruction =
    noteMode === 'detailed'
      ? 'Write Detailed Notes: thorough explanations, 4–6 bullet points per section, concrete examples in each section, and 4–6 key definitions.'
      : 'Write Quick Revision notes: high-yield, crisp bullet points (2–4 per section) for fast pre-exam review, plus concise examples and definitions.';

  const prompt = [
    'Generate Smart Notes grounded strictly in the provided study material.',
    depthInstruction,
    'Return valid JSON matching the schema.',
  ].join('\n');

  try {
    const interaction = await executeInteractionWithFallback({
      system_instruction:
        'You are PREPZEN, an accurate academic tutor. Stay strictly grounded in the provided source material.',
      input: buildInputPayload(source, prompt),
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: NOTES_SCHEMA,
      },
      store: false,
    });

    const parsed = parseJsonResponse(interaction.output_text);
    return normalizeNotes(parsed, noteMode);
  } catch (error) {
    throw mapFriendlyGeminiError(error);
  }
}
