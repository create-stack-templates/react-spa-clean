import { Outlet, Link } from "react-router-dom";

export function Layout() {
  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "2rem" }}>
      <header style={{ marginBottom: "2rem" }}>
        <nav>
          <Link to="/" style={{ fontWeight: "bold", fontSize: "1.25rem" }}>
            React SPA
          </Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
