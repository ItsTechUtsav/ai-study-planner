const CTA = () => {
  return (
    <section
      id="cta"
      style={{
        background: "#2563eb",
        color: "#fff",
        padding: "70px 20px",
        textAlign: "center",
      }}
    >
      <h2>Start Planning Your Studies Smarter</h2>
      <p style={{ margin: "15px 0" }}>
        Join thousands of students using StudySmart to stay on track.
      </p>
      <button style={styles.btn}>Get Started Free</button>
    </section>
  );
};

const styles = {
  btn: {
    marginTop: "20px",
    padding: "12px 25px",
    fontSize: "16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default CTA;
