import SkillCard from "./SkillCard";
import ResourceList from "./ResourceList";

export default function PhaseCard({
  phase,
  isOpen,
  onToggleOpen,
  progress,
  isComplete,
  onToggleSkill,
  onSkillClick,
}) {
  const { id, num, title, subtitle, duration, color, skills, projectIdea, resources } =
    phase;
  const allDone = skills.length > 0 && progress === 100;
  const skillIds = skills.map((s) => s.id);
  if (projectIdea) skillIds.push(projectIdea.id);

  const numLabel = allDone ? `✓ ${num}` : id === "phase2" && !allDone ? `→ ${num}` : num;

  return (
    <div
      className={`phase${isOpen ? " open" : ""}${allDone ? " phase-done" : ""}`}
      id={id}
    >
      <div
        className="phase-header"
        onClick={() => onToggleOpen(id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggleOpen(id);
          }
        }}
        role="button"
        tabIndex={0}
      >
        <span
          className="phase-num"
          style={{
            background: `color-mix(in srgb, var(--${color}) 15%, transparent)`,
            color: `var(--${color})`,
          }}
        >
          {numLabel}
        </span>
        <div className="phase-info">
          <div className="phase-title" style={{ color: `var(--${color})` }}>
            {allDone && id !== "phase1" ? `${title} — শেষ!` : title}
          </div>
          <div className="phase-sub">{subtitle}</div>
        </div>
        <div className="phase-meta">
          <span className="phase-duration">{allDone ? "Complete" : duration}</span>
          <span className="phase-chevron">▼</span>
        </div>
      </div>
      {skills.length > 0 && (
        <div className="phase-progress">
          <div
            className="phase-progress-fill"
            style={{
              background: `var(--${color})`,
              width: `${progress}%`,
            }}
          />
        </div>
      )}
      <div className="phase-body">
        {skills.length > 0 && (
          <>
            <div className="section-label">
              {allDone ? "তুমি যা জানো" : "শিখতে হবে"}
            </div>
            <div className="skill-grid">
              {skills.map((skill) => (
                <SkillCard
                  key={skill.id}
                  skill={skill}
                  color={color}
                  isComplete={isComplete(skill.id)}
                  onToggle={onToggleSkill}
                  onCardClick={onSkillClick}
                />
              ))}
            </div>
          </>
        )}
        {projectIdea && (
          <>
            <div className="section-label">🎯 Project Idea</div>
            <SkillCard
              skill={projectIdea}
              color={color}
              isComplete={isComplete(projectIdea.id)}
              onToggle={onToggleSkill}
              onCardClick={onSkillClick}
            />
          </>
        )}
        <ResourceList resources={resources} />
      </div>
    </div>
  );
}
