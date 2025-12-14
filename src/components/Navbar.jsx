const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>StudySmart</div>
      <div style={styles.links}>
        <a href="#features">Features</a>
        <a href="#how">How it works</a>
        <a href="#cta" className="btn">Get Started</a>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px",
    background: "#fff",
    position: "sticky",
    top: 0
  },
  logo: { fontWeight: "bold" },
  links: { display: "flex", gap: "20px" }
};

export default Navbar;
