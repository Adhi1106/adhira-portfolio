import {
  Brain,
  Code2,
  Lightbulb,
  Sparkles,
  Terminal,
  Globe,
  Wrench,
  GraduationCap,
  Users,
  Cloud,
  Trophy,
  Music2,
  Mic2,
  Headphones,
  Palette,
  Bot,
  BookOpen,
  Mail,
  Phone,
  Linkedin,
  Github,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Brain,
  Code2,
  Lightbulb,
  Sparkles,
  Terminal,
  Globe,
  Wrench,
  GraduationCap,
  Users,
  Cloud,
  Trophy,
  Music2,
  Mic2,
  Headphones,
  Palette,
  Bot,
  BookOpen,
  Mail,
  Phone,
  Linkedin,
  Github,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp className={className} aria-hidden />;
}
