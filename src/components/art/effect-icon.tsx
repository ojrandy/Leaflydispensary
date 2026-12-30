import { Coffee, Feather, Lightbulb, Moon, Palette, Smile, Sparkles, Target, Zap } from "lucide-react";

const icons = {
  relaxed: Feather,
  calm: Coffee,
  happy: Smile,
  uplifted: Sparkles,
  energetic: Zap,
  focused: Target,
  creative: Palette,
  sleepy: Moon,
  inspired: Lightbulb,
};

export function EffectIcon({ effect, className }: { effect: string; className?: string }) {
  const Icon = icons[effect.toLowerCase() as keyof typeof icons] ?? Sparkles;
  return <Icon className={className} aria-hidden />;
}
