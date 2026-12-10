// src/hooks/useTimeline.jsx
import { useContext } from "react";
import { TimelineContext } from "../context/contexts";

export function useTimeline() {
  const ctx = useContext(TimelineContext);
  if (!ctx) throw new Error("useTimeline must be used inside TimelineProvider");
  return ctx;
}
