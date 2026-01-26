import { useNavigate } from "react-router-dom";

function StartQuiz() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/quiz");
  };

  return (
    <div>
      <h1>Start Quiz</h1>
      <p>Ready to bond with your pet? Take the quiz!</p>
      <button onClick={handleStart}>Start</button>
    </div>
  );
}

export default StartQuiz;
