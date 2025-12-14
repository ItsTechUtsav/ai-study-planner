const Hero = () => {
  return (
    <section style={styles.hero}>
      <h1>Plan Smarter. Study Better.</h1>
      <p>An AI-powered study planner to manage your time effectively.</p>
      <a href="#cta" style={styles.btn}>Start Free</a>
    </section>
  );
};

const styles = {
  hero: {
    textAlign: "center",
    padding: "80px 20px"
  },
  btn: {
    display: "inline-block",
    marginTop: "20px",
    padding: "10px 20px",
    background: "#2563eb",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "5px"
  }
};

export default Hero;
