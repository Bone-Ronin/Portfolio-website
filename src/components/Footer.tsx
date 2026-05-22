export default function Footer() {
  return (
    <footer className="site-footer">
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <p className="font-display" style={{ fontSize: 22, color: "#fff", marginBottom: 10 }}>KP</p>
        <p style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.35)", maxWidth: 280 }}>
          Software developer and writer. Building things thoughtfully.
        </p>
        <div className="footer-bottom">
          <span className="footer-copy">© {new Date().getFullYear()}</span>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="https://github.com/Bone-Ronin" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
