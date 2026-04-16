import { useState } from "react";

const filters = ["All", "Tech", "Audio", "Lifestyle", "Limited"];

const FilterBar = ({ onFilter }) => {
  const [active, setActive] = useState("All");

  const handleClick = (filter) => {
    setActive(filter);
    onFilter(filter);
  };

  return (
    <div style={styles.bar}>
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => handleClick(f)}
          style={{
            ...styles.btn,
            ...(active === f ? styles.activeBtn : {}),
          }}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

const styles = {
  bar: {
    display: "flex",
    gap: "0.6rem",
    padding: "1.5rem 2.5rem",
    overflowX: "auto",
  },
  btn: {
    background: "transparent",
    border: "0.5px solid #2a2a2a",
    color: "#666",
    padding: "0.4rem 1rem",
    borderRadius: "100px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.78rem",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  activeBtn: {
    background: "#c8f060",
    color: "#0a0a0a",
    borderColor: "#c8f060",
  },
};

export default FilterBar;