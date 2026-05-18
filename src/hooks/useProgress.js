import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "swe-roadmap-completed-v2";
const OPEN_KEY = "swe-roadmap-open";

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function useProgress() {
  const [completed, setCompleted] = useState(() => loadJson(STORAGE_KEY, []));
  const [openPhases, setOpenPhases] = useState(() =>
    loadJson(OPEN_KEY, ["phase2"]),
  );
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem(OPEN_KEY, JSON.stringify(openPhases));
  }, [openPhases]);

  const showToast = useCallback((message) => {
    setToast(message);
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, []);

  const isComplete = useCallback(
    (id) => completed.includes(id),
    [completed],
  );

  const toggleComplete = useCallback(
    (id, name) => {
      setCompleted((prev) => {
        const done = prev.includes(id);
        if (done) {
          return prev.filter((x) => x !== id);
        }
        showToast(`তোমার এটা শেষ — ${name}`);
        return [...prev, id];
      });
    },
    [showToast],
  );

  const onSkillClick = useCallback(
    (id, name) => {
      if (isComplete(id)) {
        showToast(`তোমার এটা শেষ — ${name}`);
      }
    },
    [isComplete, showToast],
  );

  const togglePhase = useCallback((phaseId) => {
    setOpenPhases((prev) =>
      prev.includes(phaseId)
        ? prev.filter((x) => x !== phaseId)
        : [...prev, phaseId],
    );
  }, []);

  const isPhaseOpen = useCallback(
    (phaseId) => openPhases.includes(phaseId),
    [openPhases],
  );

  const phaseProgress = useCallback(
    (skillIds) => {
      if (!skillIds.length) return 0;
      const done = skillIds.filter((id) => completed.includes(id)).length;
      return Math.round((done / skillIds.length) * 100);
    },
    [completed],
  );

  return {
    completed,
    toast,
    isComplete,
    toggleComplete,
    onSkillClick,
    togglePhase,
    isPhaseOpen,
    phaseProgress,
  };
}
