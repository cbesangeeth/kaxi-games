import type { Side } from "@/content/games";

export default function SideView({ side }: { side: Side }) {
  return (
    <>
      {side.emoji && <span className="emoji">{side.emoji}</span>}
      {side.text && <span className="label">{side.text}</span>}
    </>
  );
}
