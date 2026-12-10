// src/context/TimelineContext.jsx
import { useState } from "react";
import { TimelineContext } from "./contexts";

export function TimelineProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const openTimeline = () => setIsOpen(true);
  const closeTimeline = () => setIsOpen(false);

  return (
    <TimelineContext.Provider value={{ isOpen, openTimeline, closeTimeline }}>
      {children}
    </TimelineContext.Provider>
  );
}
