 

import React from 'react';

export const AboutUs = () => {
  return (
    <div style={styles.container}>
      {/* Banner Section */}
      <div style={styles.banner}>
        <h1 style={styles.bannerHeading}>
          “When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need”
        </h1>
        <p style={styles.bannerSubtext}>We connect hearts through recipes.</p>
      </div>

      {/* Main Content Section */}
      <div style={styles.main}>
        {/* Description Text */}
        <div style={styles.textSection}>
          <h2 style={styles.title}>🌶️ Explore, Cook, Love — with FoodRecipe</h2>

          <p style={styles.paragraph}>
            <strong>FoodRecipe</strong> is your flavorful companion that brings together a variety of global cuisines—<strong>Indian</strong>, <strong>Italian</strong>, <strong>Mexican</strong>, and <strong>Korean</strong>—with a focus on authentic taste, easy recipes, and fun interaction.
          </p>

          <p style={styles.paragraph}>
            Whether you're an aspiring chef, a curious foodie, or just hungry — we have something delicious for you. We combine taste and tech so you can enjoy:
          </p>

          <ul style={styles.featureList}>
            <li>🍲 <strong>Browse</strong> global vegetarian dishes</li>
            <li>🔎 <strong>Search</strong> instantly by name or cuisine</li>
            <li>📖 <strong>Read & cook</strong> step-by-step recipe guides</li>
            <li>💖 <strong>Favorite/unfavorite</strong> dishes you love</li>
            <li>🛒 <strong>Order food</strong> if you're craving without cooking</li>
            <li>🎉 <strong>Play quizzes</strong> and test your food knowledge!</li>
          </ul>

          <p style={styles.quote}>
            Let food guide your journey — from our kitchen to your heart. 💛
          </p>
        </div>

        {/* Food Image */}
        <div style={styles.imageSection}>
          <img
            src="https://media.istockphoto.com/id/1250567402/photo/table-top-view-of-indian-food.webp?a=1&b=1&s=612x612&w=0&k=20&c=B0Rjj7SmL3PJhPBB23UTbJpBui19DgzIpYLbX4PzwM0="
            alt="Indian Vegetarian Food"
            style={styles.image}
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: 'Segoe UI, sans-serif',
    minHeight: '100vh',
    background: 'linear-gradient(to right, #fff8e1, #ffe4e1)',
    padding: '40px 20px',
    boxSizing: 'border-box',
  },
  banner: {
    backgroundImage: 'url("https://media.istockphoto.com/id/868408746/photo/assorted-indian-dish.webp?a=1&b=1&s=612x612&w=0&k=20&c=LWxNqGlUSb5jfhv3Fu8lzYdXOebquU0_0WUKl0f5zxk=")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '80px 20px',
    borderRadius: '16px',
    marginBottom: '50px',
    color: '#fff',
    textAlign: 'center',
    boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
  },
  bannerHeading: {
    fontSize: '30px',
    fontWeight: 'bold',
    marginBottom: '12px',
  },
  bannerSubtext: {
    fontSize: '18px',
    fontStyle: 'italic',
  },
  main: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '40px',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
    justifyContent: 'center',
  },
  textSection: {
    flex: '1 1 300px',
    maxWidth: '600px',
  },
  title: {
    color: '#e65100',
    marginBottom: '18px',
    fontSize: '22px',
  },
  paragraph: {
    fontSize: '16px',
    lineHeight: '1.8',
    color: '#333',
    marginBottom: '15px',
  },
  featureList: {
    listStyleType: 'none',
    paddingLeft: 0,
    lineHeight: '1.8',
    color: '#555',
    fontSize: '15.5px',
  },
  quote: {
    marginTop: '20px',
    fontSize: '17px',
    color: '#6a1b9a',
    fontWeight: '500',
  },
  imageSection: {
    flex: '1 1 300px',
    maxWidth: '500px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    borderRadius: '14px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
  },
};
