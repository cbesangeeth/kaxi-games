"use client";
import { useMemo, useSyncExternalStore } from "react";

export type Profile = { id: string; name: string; avatar: string; grade: number };
// progress[profileId][gameId][level] = best stars
export type Data = {
  profiles: Profile[];
  current: string | null;
  progress: Record<string, Record<string, Record<number, number>>>;
};

const KEY = "kabi-data-v2";
const EVT = "kabi-store";
const empty: Data = { profiles: [], current: null, progress: {} };

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Returns { data, ready }. ready=false during server render / hydration. */
export function useData() {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY) ?? "",
    () => null,
  );
  const data = useMemo<Data>(() => {
    if (!raw) return empty;
    try {
      return { ...empty, ...JSON.parse(raw) };
    } catch {
      return empty;
    }
  }, [raw]);
  return { data, ready: raw !== null };
}

export function update(fn: (d: Data) => Data) {
  let cur = empty;
  try {
    cur = { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {}
  localStorage.setItem(KEY, JSON.stringify(fn(cur)));
  window.dispatchEvent(new Event(EVT));
}

export const newId = () => Math.random().toString(36).slice(2, 10);

export function saveStars(profileId: string, gameId: string, level: number, stars: number) {
  update((d) => {
    const prev = d.progress[profileId]?.[gameId]?.[level] ?? 0;
    return {
      ...d,
      progress: {
        ...d.progress,
        [profileId]: {
          ...d.progress[profileId],
          [gameId]: { ...d.progress[profileId]?.[gameId], [level]: Math.max(prev, stars) },
        },
      },
    };
  });
}
