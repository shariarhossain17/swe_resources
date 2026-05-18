export default function ResourceList({ resources }) {
  if (!resources?.length) return null;

  return (
    <div className="resources">
      <div className="section-label">📚 Resources & Links</div>
      <div className="resource-list">
        {resources.map((r) => (
          <a
            key={r.href + r.name}
            className="resource-item"
            href={r.href}
            target="_blank"
            rel="noreferrer"
          >
            <div className="resource-icon" style={{ background: r.iconBg }}>
              {r.icon}
            </div>
            <div className="resource-info">
              <div className="resource-name">{r.name}</div>
              <div className="resource-desc">{r.desc}</div>
            </div>
            <span
              className="resource-type"
              style={{ background: r.typeBg, color: r.typeColor }}
            >
              {r.type}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
