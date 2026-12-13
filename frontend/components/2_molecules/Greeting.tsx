import { Avatar } from "../1_atoms";

interface GreetingProps {
  name: string;
  avatarUrl?: string | null;
  greeting?: string;
}

export function Greeting({
  name,
  avatarUrl,
  greeting = "Selamat Pagi",
}: GreetingProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar src={avatarUrl} name={name} size="md" />
      <div className="leading-tight">
        <p className="text-xs text-on-surface-muted">{greeting}</p>
        <p className="text-sm font-semibold text-on-surface">{name}</p>
      </div>
    </div>
  );
}