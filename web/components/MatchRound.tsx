"use client";
import { useMemo, useState } from "react";
import type { MatchGame } from "@/content/games";
import { pairsFor } from "@/lib/levels";
import { beep, shuffle, speak } from "@/lib/utils";
import { useDrag } from "@/lib/useDrag";
import SideView from "./SideView";

export default function MatchRound({
  game,
  level,
  onDone,
}: {
  game: MatchGame;
  level: number;
  onDone: (mistakes: number) => void;
}) {
  const round = useMemo(() => shuffle(game.pairs).slice(0, pairsFor(game, level)), [game, level]);
  const rights = useMemo(() => shuffle(round.map((_, i) => i)), [round]);
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const tryMatch = (left: number, right: number) => {
    const p = round[right];
    if (left === right) {
      beep("good");
      speak(p.right.speak ?? p.right.text);
      const next = new Set(matched).add(right);
      setMatched(next);
      setSelected(null);
      if (next.size === round.length) setTimeout(() => onDone(mistakes), 900);
    } else {
      beep("bad");
      setMistakes((m) => m + 1);
      setWrong(right);
      setTimeout(() => setWrong(null), 450);
    }
  };

  const { bind, ghost, draggingId } = useDrag({
    onTap: (id) => {
      const i = Number(id);
      setSelected(i);
      speak(round[i].left.speak ?? round[i].left.text);
    },
    onDrop: (id, target) => {
      const i = Number(id);
      if (target?.startsWith("r")) tryMatch(i, Number(target.slice(1)));
    },
  });

  const clickRight = (i: number) => {
    if (matched.has(i)) return;
    if (selected === null) return speak(round[i].right.speak ?? round[i].right.text);
    tryMatch(selected, i);
  };

  return (
    <div className="board">
      <div className="col">
        {round.map((p, i) => {
          const b = bind(
            String(i),
            <div className="card" style={{ ["--c" as string]: game.color }}>
              <SideView side={p.left} />
            </div>,
          );
          return (
            <button
              key={i}
              className={`card ${selected === i ? "sel" : ""} ${matched.has(i) ? "done" : ""} ${draggingId === String(i) ? "lifted" : ""}`}
              style={{ ["--c" as string]: game.color, ...b.style }}
              onPointerDown={matched.has(i) ? undefined : b.onPointerDown}
            >
              <SideView side={p.left} />
            </button>
          );
        })}
      </div>
      <div className="col">
        {rights.map((i) => (
          <button
            key={i}
            data-drop={`r${i}`}
            className={`card right ${matched.has(i) ? "done" : ""} ${wrong === i ? "shake" : ""}`}
            style={{ ["--c" as string]: game.color }}
            onClick={() => clickRight(i)}
          >
            <SideView side={round[i].right} />
          </button>
        ))}
      </div>
      {ghost}
    </div>
  );
}
