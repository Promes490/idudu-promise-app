const ProductCard = ({ emoji, category, name, description, price, badge }) => {
  return (
    <div style={styles.card}>
      <div style={styles.imgBox}>{emoji}</div>
      <div>
        <p style={styles.tag}>{category}</p>
        <h3 style={styles.name}>{name}</h3>
      </div>
      {badge && <span style={styles.badge}>{badge}</span>}
      <p style={styles.desc}>{description}</p>
      <div style={styles.footer}>
        <span style={styles.price}>${price}</span>
        <button style={styles.addBtn}>+</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: "#0f0f0f",
    padding: "1.6rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  imgBox: {
    aspectRatio: "1",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "3rem",
    background: "#161616",
    border: "0.5px solid #222",
    padding: "1rem",
  },
  tag: {
    fontSize: "0.7rem",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    color: "#444",
  },
  name: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "1.05rem",
    lineHeight: 1.2,
    color: "#e8e4dc",
    marginTop: "0.3rem",
  },
  badge: {
    fontSize: "0.68rem",
    background: "#1a1a1a",
    color: "#c8f060",
    border: "0.5px solid #2a2a2a",
    padding: "0.2rem 0.6rem",
    borderRadius: "100px",
    width: "fit-content",
  },
  desc: {
    fontSize: "0.8rem",
    color: "#555",
    lineHeight: 1.5,
    flex: 1,
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "0.5rem",
  },
  price: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "1.1rem",
    color: "#fff",
  },
  addBtn: {
    background: "#c8f060",
    color: "#0a0a0a",
    border: "none",
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    fontSize: "1.2rem",
    cursor: "pointer",
    fontWeight: 700,
  },
};

export default ProductCard;