const Footer = ({ storeName }) => {
  return (
    <footer style={styles.footer}>
      <span>© 2025 {storeName}</span>
      <span>Free shipping over $100</span>
    </footer>
  );
};

const styles = {
  footer: {
    padding: "2rem 2.5rem",
    borderTop: "0.5px solid #1a1a1a",
    marginTop: "2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "0.78rem",
    color: "#333",
  },
};

export default Footer;