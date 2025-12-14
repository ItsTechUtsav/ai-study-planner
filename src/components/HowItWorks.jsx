const HowItWorks = () => {
  return (
    <section id="how" className="container" style={{ padding: "60px 0" }}>
      <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
        How It Works
      </h2>

      <div style={styles.steps}>
        <div style={styles.step}>1️⃣ Add your subjects & deadlines</div>
        <div style={styles.step}>2️⃣ AI builds your study schedule</div>
        <div style={styles.step}>3️⃣ Track progress & improve</div>
      </div>
    </section>
  );
};

const styles = {
  steps: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  step: {
    background: "#eef2ff",
    padding: "20px",
    borderRadius: "8px",
    minWidth: "250px",
    textAlign: "center",
  },
};

export default HowItWorks;
