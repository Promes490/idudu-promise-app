const Navbar = ({ storeName, cartCount }) => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        {storeName}<span style={styles.dot}>.</span>
      </div>
      <div style={styles.links}>
        <span>Shop</span>
        <span>About</span>
        <span>Contact</span>
      </div>
      <button style={styles.cartBtn}>Cart ({cartCount})</button>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.4rem 2.5rem",
    borderBottom: "0.5px solid #1f1f1f",
  },
  logo: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "1.3rem",
    letterSpacing: "-0.03em",
    color: "#fff",
  },
  dot: { color: "#c8f060" },
  links: {
    display: "flex",
    gap: "2rem",
    fontSize: "0.82rem",
    color: "#888",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    cursor: "pointer",
  },
  cartBtn: {
    background: "#c8f060",
    color: "#0a0a0a",
    border: "none",
    padding: "0.5rem 1.2rem",
    borderRadius: "100px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.82rem",
    fontWeight: 500,
    cursor: "pointer",
  },
};

export default Navbar;