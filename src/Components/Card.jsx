

import React, { useState } from "react";
import { OrderForm } from "./OrderForm"; // Modal for placing orders

export const Card = ({ image, title, recipe, price }) => {
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);

  return (
    <>
      {/* Recipe Card */}
      <div
        className="recipe-card"
        onClick={() => setIsOrderFormOpen(true)}
        style={styles.card}
      >
        <img src={image} alt={title} style={styles.image} />
        <div style={styles.content}>
          <h2 style={styles.title}>{title}</h2>
          <p style={styles.recipe}>
            {recipe.slice(0, 100)}... <span style={styles.more}>see more</span>
          </p>
          <p style={styles.price}>₹{price}</p>
          <button style={styles.button}>Order Now</button>
        </div>
      </div>

      {/* Order Form Popup */}
      {isOrderFormOpen && (
        <OrderForm
          title={title}
          image={image}
          price={199}
          recipe={recipe}
          onClose={() => setIsOrderFormOpen(false)}
        />
      )}
    </>
  );
};

// 💅 Styled with flair
const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    cursor: "pointer",
    width: "300px",
    margin: "20px",
    transition: "transform 0.3s ease",
    fontFamily: "Poppins, sans-serif",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    padding: "18px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#ff5a5f",
    marginBottom: "10px",
  },
  recipe: {
    fontSize: "15px",
    color: "#444",
    lineHeight: "1.5",
    marginBottom: "12px",
  },
  more: {
    fontStyle: "italic",
    color: "#888",
    fontSize: "13px",
  },
  price: {
    fontSize: "18px",
    fontWeight: "500",
    color: "#222",
    marginBottom: "10px",
  },
  button: {
    width: "100%",
    backgroundColor: "#28a745",
    color: "#fff",
    padding: "10px 0",
    fontSize: "15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background 0.3s ease",
  },
};
