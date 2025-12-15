// src/hooks/useLevelUpModal.ts
import { useRef, useState } from "react";

export function useLevelUpModal() {
  const lastStageRef = useRef<number>(0);
  const lastCycleRef = useRef<number>(-1);

  const [modal, setModal] = useState<{
    stage: 2 | 3 | 4;
    onionName?: string;
  } | null>(null);

  function trigger(stage: number, cycle: number, onionName?: string) {
    if (stage === 4) {
      if (lastCycleRef.current === cycle) return;
      lastCycleRef.current = cycle;
      setModal({ stage: 4, onionName });
      return;
    }

    if (lastStageRef.current >= stage) return;
    lastStageRef.current = stage;
    setModal({ stage: stage as 2 | 3 });
  }

  function close() {
    setModal(null);
  }

  return { modal, trigger, close };
}
