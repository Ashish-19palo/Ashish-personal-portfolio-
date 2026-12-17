import {
  BookOpen, Bot, CalendarDays, ChartColumn, Clapperboard, CodeXml, Cpu, Film, Instagram,
  LayoutTemplate, Lightbulb, Megaphone, MessageCircle, Palette, PenTool, Rocket, Scissors,
  Send, Smartphone, Sparkles, Star, Target, TrendingUp,
} from 'lucide-react';

// Names used in the data files. Add a Lucide icon here to use it there.
const icons = {
  book: BookOpen, bot: Bot, calendar: CalendarDays, chart: ChartColumn, clapperboard: Clapperboard,
  code: CodeXml, cpu: Cpu, film: Film, instagram: Instagram, layout: LayoutTemplate,
  lightbulb: Lightbulb, megaphone: Megaphone, message: MessageCircle, palette: Palette,
  pen: PenTool, rocket: Rocket, scissors: Scissors, send: Send, smartphone: Smartphone,
  sparkles: Sparkles, star: Star, target: Target, trending: TrendingUp,
};

export default function Icon({ name, size = 20 }) {
  const Glyph = icons[name] ?? Sparkles;
  return <Glyph size={size} strokeWidth={1.75} aria-hidden="true" />;
}
