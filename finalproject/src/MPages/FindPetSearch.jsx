import { useLocation } from "react-router-dom";
import "../MPagesStyle.css/FindPetSearch.css";

function SerchedPage() {
  const { state } = useLocation();
  const results = state?.results || [];

  return (
    <div className="container">
      {results.length === 0 && <h2>No pets found 😢</h2>}

      {results.map(pet => (
        <div className="card" key={pet.id}>
          <div className="top">
            <img className="imgcat" src={pet.img} alt={pet.name} />

            <div className="content">
              <h3>{pet.name}</h3>
              <p>
                {pet.desc}
                <a href="#"> Read more</a>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SerchedPage;
