"use client";
import { useState } from "react";
import { gradeLabel } from "@/lib/levels";
import { newId, update, type Data } from "@/lib/store";

const AVATARS = ["🦊", "🐼", "🦁", "🐯", "🐸", "🐵", "🦄", "🐙", "🦖", "🐰", "🐻", "🦉", "🐳", "🚀", "🤖", "🧙"];

export default function ProfilePicker({ data, onPicked }: { data: Data; onPicked: () => void }) {
  const [creating, setCreating] = useState(data.profiles.length === 0);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [grade, setGrade] = useState(0);

  const choose = (id: string) => {
    update((d) => ({ ...d, current: id }));
    onPicked();
  };

  const create = () => {
    const id = newId();
    update((d) => ({
      ...d,
      current: id,
      profiles: [...d.profiles, { id, name: name.trim() || "Player", avatar, grade }],
    }));
    onPicked();
  };

  const remove = (id: string, name: string) => {
    if (!confirm(`Delete ${name} and all their stars?`)) return;
    update((d) => {
      const { [id]: _gone, ...progress } = d.progress;
      void _gone;
      return {
        ...d,
        profiles: d.profiles.filter((p) => p.id !== id),
        current: d.current === id ? null : d.current,
        progress,
      };
    });
  };

  if (!creating) {
    return (
      <main className="win">
        <h1>Who is playing?</h1>
        <div className="grid profiles">
          {data.profiles.map((p) => (
            <div key={p.id} className="pwrap">
              <button className="tile prof" onClick={() => choose(p.id)}>
                <span className="big">{p.avatar}</span>
                <strong>{p.name}</strong>
                <small>{gradeLabel(p.grade)}</small>
              </button>
              <button className="del" aria-label={`Delete ${p.name}`} onClick={() => remove(p.id, p.name)}>🗑</button>
            </div>
          ))}
          <button className="tile prof add" onClick={() => setCreating(true)}>
            <span className="big">➕</span>
            <strong>New player</strong>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="win">
      <h1>New player</h1>
      <input className="field" placeholder="Name" value={name} maxLength={16} onChange={(e) => setName(e.target.value)} />
      <div className="avatars">
        {AVATARS.map((a) => (
          <button key={a} className={`av ${a === avatar ? "on" : ""}`} onClick={() => setAvatar(a)}>
            {a}
          </button>
        ))}
      </div>
      <label className="gradepick">
        Grade
        <select className="field" value={grade} onChange={(e) => setGrade(Number(e.target.value))}>
          {Array.from({ length: 13 }, (_, g) => (
            <option key={g} value={g}>{gradeLabel(g)}</option>
          ))}
        </select>
      </label>
      <div className="row">
        <button className="btn" onClick={create}>✔ Let&apos;s play!</button>
        {data.profiles.length > 0 && (
          <button className="btn alt" onClick={() => setCreating(false)}>Back</button>
        )}
      </div>
    </main>
  );
}
