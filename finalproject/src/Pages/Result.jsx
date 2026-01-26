import "./quiz.css";

function Result({ score }) {
  let level = "";
  let tips = "";

  if (score <= 10) {
    level = "Low Bonding 💔";
    tips =
      "Spend more quality time, play daily, and use gentle communication.";
  } else if (score <= 18) {
    level = "Medium Bonding 💛";
    tips =
      "You're doing good! Improve routine, play more, and reward good behavior.";
  } else {
    level = "High Bonding 💚";
    tips =
      "Excellent bond! Keep it up and try new fun activities together.";
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Your Result</h1>
        <h2>{level}</h2>
        <p className="score">Score: {score} / 25</p>
        <p>{tips}</p>
      </div>
    </div>
  );
}

export default Result;
