"use client";
import { useMemo, useState } from "react";
import type { Side, SortGame } from "@/content/games";
import { sortSpec } from "@/lib/levels";
import { beep, shuffle, speak } from "@/lib/utils";
import { useDrag } from "@/lib/useDrag";
import SideView from "./SideView";

type Item = { id: number; bucket: number; side: Side };

export default function SortRound({
  game,
  level,
  onDone,
}: {
  game: SortGame;
  level: number;
  onDone: (mistakes: number) => void;
}) {
  const { buckets, items } = useMemo(() => {
    const spec = sortSpec(game, level);
    const chosen = shuffle(game.buckets).slice(0, spec.buckets);
    const items: Item[] = [];
    chosen.forEach((b, bi) =>
      shuffle(b.items)
        .slice(0, spec.perBucket)
        .forEach((side) => items.push({ id: items.length, bucket: bi, side })),
    );
    return { buckets: chosen, items: shuffle(items) };
  }, [game, level]);

  const [placed, setPlaced] = useState<Record<number, number>>({}); // itemId -> bucket
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const place = (itemId: number, bucket: number) => {
    const item = items[items.findIndex((x) => x.id === itemId)];
    if (item.bucket === bucket) {
      beep("good");
      const next = { ...placed, [itemId]: bucket };
      setPlaced(next);
      setSelected(null);
      if (Object.keys(next).length === items.length) setTimeout(() => onDone(mistakes), 900);
    } else {
      beep("bad");
      setMistakes((m) => m + 1);
      setWrong(bucket);
      setTimeout(() => setWrong(null), 450);
    }
  };

  const { bind, ghost, draggingId } = useDrag({
    onTap: (id) => {
      const it = items.find((x) => x.id === Number(id))!;
      setSelected(it.id);
      speak(it.side.speak ?? it.side.text);
    },
    onDrop: (id, target) => {
      if (target?.startsWith("b")) place(Number(id), Number(target.slice(1)));
    },
  });

  const remaining = items.filter((it) => !(it.id in placed));

  return (
    <div>
      <div className="buckets" style={{ gridTemplateColumns: `repeat(${buckets.length}, 1fr)` }}>
        {buckets.map((b, bi) => (
          <button
            key={bi}
            data-drop={`b${bi}`}
            className={`bucket ${wrong === bi ? "shake" : ""}`}
            style={{ ["--c" as string]: game.color }}
            onClick={() => selected !== null && place(selected, bi)}
          >
            <div className="bhead">
              <span className="emoji">{b.emoji}</span>
              <span className="label">{b.name}</span>
            </div>
            <div className="bitems">
              {items
                .filter((it) => placed[it.id] === bi)
                .map((it) => (
                  <span key={it.id} className="mini">
                    {it.side.emoji ?? it.side.text}
                  </span>
                ))}
            </div>
          </button>
        ))}
      </div>
      <div className="tray">
        {remaining.map((it) => {
          const ghostEl = (
            <div className="card chip" style={{ ["--c" as string]: game.color }}>
              <SideView side={it.side} />
            </div>
          );
          const b = bind(String(it.id), ghostEl);
          return (
            <div
              key={it.id}
              role="button"
              className={`card chip ${selected === it.id ? "sel" : ""} ${draggingId === String(it.id) ? "lifted" : ""}`}
              style={{ ["--c" as string]: game.color, ...b.style }}
              onPointerDown={b.onPointerDown}
            >
              <SideView side={it.side} />
            </div>
          );
        })}
      </div>
      {ghost}
    </div>
  );
}
