"use client";
import { useRef, useState, type ReactNode } from "react";
import { games, gameKindLabel, type Game } from "@/content/games";
import MatchRound from "@/components/MatchRound";
import MemoryRound from "@/components/MemoryRound";
import SortRound from "@/components/SortRound";
import ProfilePicker from "@/components/ProfilePicker";
import { LEVELS, gradeLabel, levelInfo, startLevel } from "@/lib/levels";
import { saveStars, useData } from "@/lib/store";
import { beep, speak, starsFor } from "@/lib/utils";

type Screen =
  | { name: "home" }
  | { name: "profiles" }
  | { name: "levels"; game: Game }
  | { name: "play"; game: Game; level: number; key: number }
  | { name: "win"; game: Game; level: number; stars: number };

export default function Home() {
  const { data, ready } = useData();
  const [screen, setScreen] = useState<Screen>({ name: "home" });
  const runs = useRef(0);

  if (!ready) return <main />;

  const profile = data.profiles.find((p) => p.id === data.current);
  if (!profile || screen.name === "profiles") {
    return <ProfilePicker data={data} onPicked={() => setScreen({ name: "home" })} />;
  }

  const prog = data.progress[profile.id] ?? {};
  const levelStars = (g: Game, l: number) => prog[g.id]?.[l] ?? 0;
  const isUnlocked = (g: Game, l: number) => l <= startLevel(g, profile.grade) || levelStars(g, l - 1) > 0;
  const gameTotal = (g: Game) => Array.from({ length: LEVELS }, (_, i) => levelStars(g, i + 1)).reduce((a, b) => a + b, 0);
  const total = games.reduce((a, g) => a + gameTotal(g), 0);

  const bar = (
    <nav className="topbar">
      <button className="back" onClick={() => setScreen({ name: "home" })}>🏠 Home</button>
      <button className="back who" onClick={() => setScreen({ name: "profiles" })}>
        {profile.avatar} {profile.name} · 🔄 Switch
      </button>
      <div className="stars">⭐ {total}</div>
    </nav>
  );
  const wrap = (node: ReactNode) => (
    <>
      {bar}
      {node}
    </>
  );

  const play = (game: Game, level: number) => {
    speak(game.instruction);
    setScreen({ name: "play", game, level, key: ++runs.current });
  };

  const tile = (g: Game) => (
    <button key={g.id} className="tile" style={{ background: g.color }} onClick={() => setScreen({ name: "levels", game: g })}>
      <span className="big">{g.emoji}</span>
      <strong>{g.title}</strong>
      <small>{gameKindLabel[g.kind]} · {g.gradeFrom === g.gradeTo ? gradeLabel(g.gradeFrom) : `${gradeLabel(g.gradeFrom)}–${g.gradeTo}`}</small>
      <span className="tstars">⭐ {gameTotal(g)}/{LEVELS * 3}</span>
    </button>
  );

  // ───── Home ─────
  if (screen.name === "home") {
    const mine = games.filter((g) => g.gradeFrom <= profile.grade && profile.grade <= g.gradeTo);
    const others = games.filter((g) => !mine.includes(g));
    return wrap(
      <main>
        <h2>Games for you</h2>
        <div className="grid">{mine.map(tile)}</div>
        {mine.length === 0 && <p>No games for this grade yet — try the ones below!</p>}
        {others.length > 0 && (
          <details className="more">
            <summary>More games ({others.length})</summary>
            <div className="grid">{others.map(tile)}</div>
          </details>
        )}
      </main>,
    );
  }

  // ───── Level picker ─────
  if (screen.name === "levels") {
    const g = screen.game;
    return wrap(
      <main>
        <header>
          <div className="stars">{g.emoji} {g.title}</div>
        </header>
        <div className="levels">
          {Array.from({ length: LEVELS }, (_, i) => i + 1).map((l) => {
            const open = isUnlocked(g, l);
            const s = levelStars(g, l);
            return (
              <button
                key={l}
                className={`level ${open ? "" : "locked"}`}
                style={{ ["--c" as string]: g.color }}
                disabled={!open}
                onClick={() => play(g, l)}
              >
                <span className="num">{open ? l : "🔒"}</span>
                <span>Level {l}</span>
                <small>{levelInfo(g, l)}</small>
                <span className="lstars">{[1, 2, 3].map((n) => (n <= s ? "⭐" : "☆")).join("")}</span>
              </button>
            );
          })}
        </div>
        <p className="hint">Finish a level to unlock the next one!</p>
      </main>,
    );
  }

  // ───── Play ─────
  if (screen.name === "play") {
    const { game, level } = screen;
    const done = (mistakes: number) => {
      const stars = starsFor(mistakes);
      saveStars(profile.id, game.id, level, stars);
      beep("win");
      speak("Great job!");
      setScreen({ name: "win", game, level, stars });
    };
    return wrap(
      <main>
        <header>
          <button className="back" onClick={() => setScreen({ name: "levels", game })}>⬅ Levels</button>
          <button className="inst" onClick={() => speak(game.instruction)}>
            🔊 {game.instruction}
          </button>
          <div className="stars">Lv {level}</div>
        </header>
        {game.kind === "match" && <MatchRound key={screen.key} game={game} level={level} onDone={done} />}
        {game.kind === "memory" && <MemoryRound key={screen.key} game={game} level={level} onDone={done} />}
        {game.kind === "sort" && <SortRound key={screen.key} game={game} level={level} onDone={done} />}
      </main>,
    );
  }

  // ───── Win ─────
  const { game, level, stars } = screen;
  const last = level >= LEVELS;
  return wrap(
    <main className="win">
      <div className="confetti">{last ? "🏆" : "🎉"}</div>
      <h1>{last ? "You finished every level!" : `Level ${level} complete!`}</h1>
      <div className="stars big">{"⭐".repeat(stars)}</div>
      <div className="row">
        {!last && <button className="btn" onClick={() => play(game, level + 1)}>➡ Level {level + 1}</button>}
        <button className="btn alt" onClick={() => play(game, level)}>🔁 Again</button>
        <button className="btn alt" onClick={() => setScreen({ name: "levels", game })}>📋 Levels</button>
        <button className="btn alt" onClick={() => setScreen({ name: "home" })}>🏠 Home</button>
      </div>
    </main>,
  );
}
