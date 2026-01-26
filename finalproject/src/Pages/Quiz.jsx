import { useState } from "react";
import Result from "./Result";
import "./quiz.css";

const questions = [
  {
    question: "How much time do you spend with your pet daily?",
    options: [
      { text: "Less than 10 minutes", score: 1 },
      { text: "10–30 minutes", score: 3 },
      { text: "30–60 minutes", score: 5 },
    ],
  },
  {
    question: "How often do you play with your pet?",
    options: [
      { text: "Rarely", score: 1 },
      { text: "Sometimes", score: 3 },
      { text: "Daily", score: 5 },
    ],
  },
  {
    question: "Do you reward your pet for good behavior?",
    options: [
      { text: "Never", score: 1 },
      { text: "Sometimes", score: 3 },
      { text: "Always", score: 5 },
    ],
  },
  {
    question: "How do you communicate with your pet?",
    options: [
      { text: "I ignore them", score: 1 },
      { text: "I talk sometimes", score: 3 },
      { text: "I use gentle voice and commands", score: 5 },
    ],
  },
  {
    question: "Does your pet have a routine?",
    options: [
      { text: "No routine", score: 1 },
      { text: "Sometimes", score: 3 },
      { text: "Yes, consistent routine", score: 5 },
    ],
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (value) => {
    setScore(score + value);
    current + 1 < questions.length
      ? setCurrent(current + 1)
      : setShowResult(true);
  };

  if (showResult) return <Result score={score} />;

  return (
    <div className="container">
      <div className="card">
        <h2>{questions[current].question}</h2>

        <div className="options">
          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              className="option-btn"
              onClick={() => handleAnswer(opt.score)}
            >
              {opt.text}
            </button>
          ))}
        </div>

        <p className="progress">
          Question {current + 1} of {questions.length}
        </p>
      </div>
    </div>
  );
}

export default Quiz;
