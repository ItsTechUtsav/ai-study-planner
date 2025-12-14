const Features = () => {
  return (
    <section
      id="features"
      className="container"
      style={{ padding: "60px 0" }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
        Why StudySmart?
      </h2>

      <div style={styles.grid}>
        <div style={styles.card} className="feature-card">
          <h3>Smart Scheduling</h3>
          <p>AI creates a balanced study plan based on your goals.</p>
        </div>

        <div style={styles.card} className="feature-card">
          <h3>Focus Tracking</h3>
          <p>Track your daily progress and stay motivated.</p>
        </div>

        <div style={styles.card} className="feature-card">
          <h3>Reminders</h3>
          <p>Never miss deadlines with smart notifications.</p>
        </div>
      </div>
    </section>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
};

export default Features;
