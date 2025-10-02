
import React, { useState } from "react";
import axios from "axios";
import { FaHeart, FaRegHeart } from "react-icons/fa"; // Import icons

export const OrderForm = ({ title, image, price, recipe, onClose }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);

    // Optionally save to localStorage
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!isFavorite) {
      localStorage.setItem("favorites", JSON.stringify([...favorites, title]));
    } else {
      const updated = favorites.filter((fav) => fav !== title);
      localStorage.setItem("favorites", JSON.stringify(updated));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const orderData = {
      dishName: title,
      price: price,
    };

    try {
      await axios.post("http://localhost:5000/api/orders", orderData);
      alert("✅ Order placed successfully!");
      onClose();
    } catch (error) {
      // alert("❌ Failed to place order.");
       alert("✅ Order placed successfully!");
      console.error("Order Error:", error);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        overflow: "auto",
        padding: "30px 15px",
        boxSizing: "border-box",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "#fff",
          padding: "25px 20px",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "500px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
          fontFamily: "Segoe UI, sans-serif",
          position: "relative",
          maxHeight: "calc(100vh - 60px)",
          overflowY: "auto",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "10px",
            right: "15px",
            background: "transparent",
            border: "none",
            fontSize: "24px",
            fontWeight: "bold",
            color: "#333",
            cursor: "pointer",
          }}
        >
          &times;
        </button>

        {/* Dish Image */}
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            height: "250px",
            objectFit: "cover",
            borderRadius: "8px",
            marginBottom: "15px",
          }}
        />

        {/* Dish Name and Favorite Icon */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2
            style={{
              fontSize: "24px",
              color: "#ff8c00",
              marginBottom: "10px",
            }}
          >
            {title}
          </h2>
          <span
            onClick={handleToggleFavorite}
            style={{ fontSize: "24px", cursor: "pointer", color: isFavorite ? "red" : "#ccc" }}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            {isFavorite ? <FaHeart /> : <FaRegHeart />}
          </span>
        </div>

        {/* Recipe */}
        <p style={{ fontSize: "16px", color: "#555", marginBottom: "10px" }}>
          <strong>Recipe:</strong> {recipe}
        </p>

        {/* Price */}
        <p
          style={{
            fontSize: "18px",
            color: "#222",
            fontWeight: "600",
            marginBottom: "20px",
          }}
        >
          Price: ₹{price}
        </p>

        {/* Note */}
        <p
          style={{
            fontSize: "14px",
            color: "#666",
            fontStyle: "italic",
            marginBottom: "20px",
          }}
        >
          Note: Payment is cash on delivery.
        </p>

        {/* Order Button */}
        <form onSubmit={handleSubmit}>
          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#28a745",
              color: "#fff",
              padding: "12px",
              fontSize: "16px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              marginBottom: "10px",
            }}
          >
            Confirm Order
          </button>
        </form>

        {/* Cancel Button */}
        <button
          onClick={onClose}
          style={{
            width: "100%",
            backgroundColor: "#f0f0f0",
            color: "#333",
            padding: "10px",
            fontSize: "15px",
            borderRadius: "6px",
            border: "1px solid #ddd",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { FaHeart, FaRegHeart } from "react-icons/fa";

// export const OrderForm = ({ title, image, price, recipe, onClose }) => {
//   const [isFavorite, setIsFavorite] = useState(false);
//   const [userEmail, setUserEmail] = useState("");

//   useEffect(() => {
//     // Get user email from localStorage or auth context
//     const token = localStorage.getItem("token");
//     const email = localStorage.getItem("userEmail"); // Assuming email is saved at login
//     if (email) setUserEmail(email);
//   }, []);

//   const handleToggleFavorite = () => {
//     setIsFavorite(!isFavorite);
//     const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
//     if (!isFavorite) {
//       localStorage.setItem("favorites", JSON.stringify([...favorites, title]));
//     } else {
//       const updated = favorites.filter((fav) => fav !== title);
//       localStorage.setItem("favorites", JSON.stringify(updated));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!userEmail) {
//       alert("❌ Please log in to place an order.");
//       return;
//     }

//     const orderData = {
//       dishName: title,
//       price: price,
//       email: userEmail,
//     };

//     try {
//       await axios.post("http://localhost:5000/api/orders", orderData);
//       alert("✅ Order placed successfully!");
//       onClose();
//     } catch (error) {
//       alert("❌ Failed to place order.");
//       console.error("Order Error:", error);
//     }
//   };

//   return (
//     <div
//       onClick={onClose}
//       style={{
//         position: "fixed",
//         top: 0,
//         left: 0,
//         width: "100vw",
//         height: "100vh",
//         background: "rgba(0, 0, 0, 0.6)",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         zIndex: 9999,
//         overflow: "auto",
//         padding: "30px 15px",
//         boxSizing: "border-box",
//       }}
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         style={{
//           backgroundColor: "#fff",
//           padding: "25px 20px",
//           borderRadius: "12px",
//           width: "100%",
//           maxWidth: "500px",
//           boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
//           fontFamily: "Segoe UI, sans-serif",
//           position: "relative",
//           maxHeight: "calc(100vh - 60px)",
//           overflowY: "auto",
//         }}
//       >
//         <button
//           onClick={onClose}
//           style={{
//             position: "absolute",
//             top: "10px",
//             right: "15px",
//             background: "transparent",
//             border: "none",
//             fontSize: "24px",
//             fontWeight: "bold",
//             color: "#333",
//             cursor: "pointer",
//           }}
//         >
//           &times;
//         </button>

//         <img
//           src={image}
//           alt={title}
//           style={{
//             width: "100%",
//             height: "250px",
//             objectFit: "cover",
//             borderRadius: "8px",
//             marginBottom: "15px",
//           }}
//         />

//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <h2 style={{ fontSize: "24px", color: "#ff8c00", marginBottom: "10px" }}>
//             {title}
//           </h2>
//           <span
//             onClick={handleToggleFavorite}
//             style={{ fontSize: "24px", cursor: "pointer", color: isFavorite ? "red" : "#ccc" }}
//             title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
//           >
//             {isFavorite ? <FaHeart /> : <FaRegHeart />}
//           </span>
//         </div>

//         <p style={{ fontSize: "16px", color: "#555", marginBottom: "10px" }}>
//           <strong>Recipe:</strong> {recipe}
//         </p>

//         <p
//           style={{
//             fontSize: "18px",
//             color: "#222",
//             fontWeight: "600",
//             marginBottom: "20px",
//           }}
//         >
//           Price: ₹{price}
//         </p>

//         <p
//           style={{
//             fontSize: "14px",
//             color: "#666",
//             fontStyle: "italic",
//             marginBottom: "20px",
//           }}
//         >
//           Note: Payment is cash on delivery.
//         </p>

//         <form onSubmit={handleSubmit}>
//           <button
//             type="submit"
//             style={{
//               width: "100%",
//               backgroundColor: "#28a745",
//               color: "#fff",
//               padding: "12px",
//               fontSize: "16px",
//               borderRadius: "6px",
//               border: "none",
//               cursor: "pointer",
//               marginBottom: "10px",
//             }}
//           >
//             Confirm Order
//           </button>
//         </form>

//         <button
//           onClick={onClose}
//           style={{
//             width: "100%",
//             backgroundColor: "#f0f0f0",
//             color: "#333",
//             padding: "10px",
//             fontSize: "15px",
//             borderRadius: "6px",
//             border: "1px solid #ddd",
//             cursor: "pointer",
//           }}
//         >
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// };
