"use client";
import { useMemo, useRef, useState } from "react";
import type { MemoryGame } from "@/content/games";
import { pairsFor } from "@/lib/levels";
import { beep, shuffle, speak } from "@/lib/utils";
import SideView from "./SideView";

export default function MemoryRound({
  game,
  level,
  onDone,
}: {
  game: MemoryGame;
  level: number;
  onDone: (mistakes: number) => void;
}) {
  const cards = useMemo(() => {
    const chosen = shuffle(game.pairs).slice(0, pairsFor(game, level));
    return shuffle(
      chosen.flatMap((p, i) => [
        { pair: i, side: p.left },
        { pair: i, side: p.right },
      ]),
    );
  }, [game, level]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [mistakes, setMistakes] = useState(0);
  const busy = useRef(false);
  const cols = cards.length <= 6 ? 3 : cards.length <= 12 ? 4 : 5;

  const flip = (idx: number) => {
    if (busy.current || open.includes(idx) || matched.has(cards[idx].pair)) return;
    beep("flip");
    speak(cards[idx].side.speak ?? cards[idx].side.text);
    const now = [...open, idx];
    setOpen(now);
    if (now.length < 2) return;
    busy.current = true;
    const [a, b] = now;
    if (cards[a].pair === cards[b].pair) {
      setTimeout(() => {
        beep("good");
        const next = new Set(matched).add(cards[a].pair);
        setMatched(next);
        setOpen([]);
        busy.current = false;
        if (next.size * 2 === cards.length) setTimeout(() => onDone(mistakes), 700);
      }, 600);
    } else {
      setTimeout(() => {
        beep("bad");
        setMistakes((m) => m + 1);
        setOpen([]);
        busy.current = false;
      }, 1100);
    }
  };

  return (
    <div className="memgrid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {cards.map((c, i) => {
        const up = open.includes(i) || matched.has(c.pair);
        return (
          <button
            key={i}
            className={`mcard ${up ? "up" : ""} ${matched.has(c.pair) ? "done" : ""}`}
            style={{ ["--c" as string]: game.color }}
            onClick={() => flip(i)}
          >
            {up ? <SideView side={c.side} /> : <span className="emoji">❓</span>}
          </button>
        );
      })}
    </div>
  );
}
