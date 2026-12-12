import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Flame, Heart,
  Laugh, LogIn, LogOut, MessageCircle, PartyPopper, Pencil, Sparkles, Trash2,
} from "lucide-react";

const icons = {
  chat: MessageCircle, delete: Trash2, down: ArrowDown, edit: Pencil, external: ArrowUpRight,
  left: ArrowLeft, right: ArrowRight, prev: ChevronLeft, next: ChevronRight,
  signIn: LogIn, signOut: LogOut,
  heart: Heart, fire: Flame, clap: PartyPopper, wow: Sparkles, laugh: Laugh,
};

export type IconName = keyof typeof icons;

export function Icon({ name, size = 14 }: { name: IconName; size?: number }) {
  const Glyph = icons[name];
  return <span className="icon" aria-hidden="true"><Glyph size={size} strokeWidth={1.75} /></span>;
}
