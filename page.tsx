const stats = [
  ["Attendance today", "—", "Live totals will appear after database setup"],
  ["Registered members", "—", "Member records will appear here"],
  ["Present media team", "—", "Team count will appear here"],
  ["Active service", "—", "Select a service to begin check-in"],
];

export default function HomePage() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/"><span className="brand-mark">C</span><span><strong>ChurchConnect</strong><small>THE CITY OF GOD</small></span></a>
        <span className="status"><i /> Setup in progress</span>
      </header>
      <section className="hero">
        <p className="eyebrow">THE CHURCH OF PENTECOST · DODOWA</p>
        <h1>Welcome to <span>ChurchConnect</span></h1>
        <p className="intro">Attendance and service coordination for the English Assembly, Dodowa – The City of God.</p>
        <a className="primary" href="#attendance">Attendance overview</a>
      </section>
      <section id="attendance" className="section">
        <div className="section-heading"><div><p className="eyebrow">SERVICE MANAGEMENT</p><h2>Attendance overview</h2></div><span className="pill">Database setup pending</span></div>
        <div className="stats">{stats.map(([label, value, note]) => <article className="stat-card" key={label}><p>{label}</p><strong>{value}</strong><small>{note}</small></article>)}</div>
      </section>
      <section className="setup">
        <div><p className="eyebrow">IMPLEMENTATION STATUS</p><h2>Finish setting up your attendance system</h2><p>The application entry point is now in place. Supabase tables, secure member registration, camera check-in, facial matching and live media-team reporting still need to be configured and tested before use in a service.</p></div>
        <ol><li>Verify Supabase connection and database schema</li><li>Build member and service attendance records</li><li>Implement camera check-in with consent and manual fallback</li><li>Enable live attendance totals for the media team</li></ol>
      </section>
      <footer>© {new Date().getFullYear()} The Church of Pentecost · English Assembly Dodowa – The City of God</footer>
    </main>
  );
}
