import {
  BarChart3,
  BookOpenText,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Mic,
} from 'lucide-react';

const ICON_MAP = {
  layout: LayoutDashboard,
  book: BookOpenText,
  quiz: HelpCircle,
  cards: Layers,
  mic: Mic,
  chart: BarChart3,
};

export default function PhaseIcon({ name, className = 'h-5 w-5' }) {
  const IconComponent = ICON_MAP[name] || BookOpenText;
  return <IconComponent className={className} aria-hidden="true" />;
}
