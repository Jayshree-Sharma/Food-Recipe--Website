
import React, { useState } from 'react';

const questions = [
  // Indian
  {
    question: "What is the main ingredient in 'Dal Makhani'?",
    options: ["Chickpeas", "Kidney Beans & Urad Dal", "Lentils", "Paneer"],
    answer: "Kidney Beans & Urad Dal",
  },
  {
    question: "Which Indian bread is cooked in a tandoor?",
    options: ["Paratha", "Chapati", "Naan", "Bhatura"],
    answer: "Naan",
  },
  // Italian
  {
    question: "Which sauce is traditionally used in Margherita Pizza?",
    options: ["Alfredo", "Pesto", "Tomato Basil", "Carbonara"],
    answer: "Tomato Basil",
  },
  {
    question: "Which cheese is most used in Italian cooking?",
    options: ["Mozzarella", "Cheddar", "Feta", "Paneer"],
    answer: "Mozzarella",
  },
  // Mexican
  {
    question: "What is the main ingredient of guacamole?",
    options: ["Tomato", "Onion", "Avocado", "Lime"],
    answer: "Avocado",
  },
  {
    question: "Which Mexican dish is wrapped in a tortilla?",
    options: ["Sushi", "Quesadilla", "Biryani", "Dim Sum"],
    answer: "Quesadilla",
  },
  // Korean
  {
    question: "Which Korean dish is made of fermented vegetables?",
    options: ["Ramen", "Kimchi", "Bibimbap", "Tteokbokki"],
    answer: "Kimchi",
  },
  {
    question: "Which ingredient is common in Korean BBQ?",
    options: ["Lamb", "Chicken", "Pork", "Fish"],
    answer: "Pork",
  },
  // Mix
  {
    question: "Which Indian sweet is soaked in syrup?",
    options: ["Ladoo", "Jalebi", "Kheer", "Gulab Jamun"],
    answer: "Gulab Jamun",
  },
  {
    question: "Which Italian pasta is tube-shaped?",
    options: ["Spaghetti", "Fusilli", "Penne", "Tagliatelle"],
    answer: "Penne",
  },
];

export const FoodQuiz = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    const correct = option === questions[current].answer;
    if (correct) setScore(score + 1);

    setPopupMessage(correct ? "🎉 You are correct!" : `❌ Wrong! Correct: ${questions[current].answer}`);
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Segoe UI", maxWidth: "700px", margin: "auto" }}>
      <h2 style={{ textAlign: "center", color: "#ff6600" }}>🌍 Global Food Quiz</h2>

      {showResult ? (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <h3>Your Score: {score} / {questions.length}</h3>
          <button onClick={restartQuiz} style={{
            marginTop: "20px", padding: "12px 24px",
            fontSize: "16px", borderRadius: "8px",
            border: "none", backgroundColor: "#ff6600", color: "#fff", cursor: "pointer"
          }}>
            Restart Quiz
          </button>
        </div>
      ) : (
        <div style={{
          marginTop: "30px",
          padding: "25px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          backgroundColor: "#f9f9f9",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
        }}>
          <h3 style={{ marginBottom: "20px" }}>{questions[current].question}</h3>
          {questions[current].options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(option)}
              style={{
                display: "block",
                margin: "10px 0",
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                backgroundColor: "#fff",
                cursor: "pointer",
                fontSize: "16px"
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {showPopup && (
        <div style={{
          position: "fixed",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: "#fff",
          padding: "25px 40px",
          borderRadius: "10px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
          zIndex: 1000,
          fontSize: "18px",
          fontWeight: "500",
          color: popupMessage.includes("correct") ? "#28a745" : "#dc3545"
        }}>
          {popupMessage}
        </div>
      )}
    </div>
  );
};
