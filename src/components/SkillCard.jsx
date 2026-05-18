export default function SkillCard({
  skill,
  color,
  isComplete,
  onToggle,
  onCardClick,
}) {
  return (
    <div
      className={`skill-card${isComplete ? " skill-card--done" : ""}`}
      onClick={() => onCardClick(skill.id, skill.name)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onCardClick(skill.id, skill.name);
        }
      }}
    >
      <div className="skill-top">
        <span
          className="skill-cat"
          style={{
            background: `color-mix(in srgb, var(--${color}) 10%, transparent)`,
            color: `var(--${color})`,
          }}
        >
          {skill.cat}
        </span>
        <button
          type="button"
          className={`skill-check${isComplete ? " skill-check--on" : ""}`}
          aria-label={isComplete ? "অসম্পূর্ণ করো" : "সম্পন্ন করো"}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(skill.id, skill.name);
          }}
        >
          {isComplete ? "✓" : ""}
        </button>
      </div>
      <div className="skill-name">{skill.name}</div>
      <div className="skill-desc">{skill.desc}</div>
      {isComplete && <div className="skill-done-label">তোমার এটা শেষ</div>}
    </div>
  );
}
