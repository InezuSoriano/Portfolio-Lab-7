import Link from "next/link";

export default function Navbar() {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 10, backdropFilter: "blur(10px)" }}>
      <div className="container" style={{ paddingTop: 14, paddingBottom: 14 }}>
        <nav
          className="card"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}
        >
          <Link href="/" style={{ fontWeight: 700 }}>
            Inicio
          </Link>

          <div style={{ display: "flex", gap: 14 }}>
            <Link href="/projects">Projects</Link>
            <Link href="/about">About me</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}