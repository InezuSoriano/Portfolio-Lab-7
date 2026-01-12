import { profile } from "../data/profile";

export default function AboutPage() {
  return (
    <>
      <h1>About me</h1>
      <p>{profile.summary}</p>

      <h2>Skills</h2>
      <ul className="badges">
        {profile.skills.map((s) => (
          <li className="badge" key={s}>{s}</li>
        ))}
      </ul>

      <h2>Experience</h2>
      <div className="grid" style={{ marginTop: 14 }}>
        {profile.experience.map((e) => (
          <div className="card" key={e.company + e.role}>
            <h3>{e.role} · {e.company}</h3>
            <p>{e.period}</p>
            <ul style={{ marginTop: 10, color: "rgba(255,255,255,0.75)", lineHeight: 1.7 }}>
              {e.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}