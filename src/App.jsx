import phases from "./data/roadmap";
import { useProgress } from "./hooks/useProgress";
import Hero from "./components/Hero";
import PhaseCard from "./components/PhaseCard";
import Toast from "./components/Toast";

function getSkillIds(phase) {
  const ids = phase.skills.map((s) => s.id);
  if (phase.projectIdea) ids.push(phase.projectIdea.id);
  return ids;
}

export default function App() {
  const {
    toast,
    isComplete,
    toggleComplete,
    onSkillClick,
    togglePhase,
    isPhaseOpen,
    phaseProgress,
  } = useProgress();

  return (
    <div className="container">
      <Hero />
      {phases.map((phase) => (
        <PhaseCard
          key={phase.id}
          phase={phase}
          isOpen={isPhaseOpen(phase.id)}
          onToggleOpen={togglePhase}
          progress={phaseProgress(getSkillIds(phase))}
          isComplete={isComplete}
          onToggleSkill={toggleComplete}
          onSkillClick={onSkillClick}
        />
      ))}
      <footer className="footer">
        <p>Made By Code_Hacker_17</p>
        <p className="footer-mono">consistency &gt; intensity</p>
      </footer>
      <Toast message={toast} />
    </div>
  );
}
