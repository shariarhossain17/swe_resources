import { hero } from "../data/roadmap";

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-tag">{hero.tag}</div>
      <h1>{hero.title}</h1>
      <p className="hero-sub">{hero.subtitle}</p>
    </div>
  );
}
