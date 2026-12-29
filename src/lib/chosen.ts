"use client";

import { useSyncExternalStore } from "react";
import { fabrics } from "@/data/content";

/** Những gì khách đã chọn khi xem trang, điền sẵn vào form đặt lịch: mẫu vải và tình trạng nhà. */
type Chosen = { fabric?: string; need?: string };
const empty: Chosen = {};
let chosen = empty;
const listeners = new Set<() => void>();

export const choose = (next: Chosen) => {
  chosen = { ...chosen, ...next };
  listeners.forEach((l) => l());
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
export const useChosen = () => {
  const { fabric, need } = useSyncExternalStore(subscribe, () => chosen, () => empty);
  return { fabric: fabrics.find((f) => f.id === fabric), need };
};
