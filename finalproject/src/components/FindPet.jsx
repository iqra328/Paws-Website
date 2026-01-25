// Pet Details Fields

// Pet Name – text input

// User can enter the pet’s name

// Example: "Buddy"

// Pet Type / Species – select dropdown

// Dog, Cat, Rabbit, etc.

// Breed – text input or dropdown

// Optional depending on type

// Age – number input

// In months or years

// Gender – radio buttons

// Male / Female

// Size – select dropdown

// Small / Medium / Large

// Temperament / Personality – checkboxes

// Friendly, Calm, Active, Protective, etc.

// Image Upload – file input

// Let user pick a pet image

// Preview it in the UI

// Description / Notes – textarea

// Optional free text

// Submit Button – to save data (for now, store in state)

// ✅ Optional Extras (Advanced Features)

// Location / Adoption Center – text input or dropdown

// Vaccinated / Health Status – checkboxes

// Filter by Criteria – if you want user to search/filter pets

import { useState } from "react";

function FindPet() {
  const [pet, setPet] = useState("");
  const [breed, setBreed] = useState("");

  const petsTypes = ["Dog", "Cat", "Rabbit", "Bird", "Fish"];

  const petBreeds = {
    Dog: ["French Bulldog", "Labrador Retriever", "Golden Retriever"],
    Cat: ["Persian", "Siamese", "Maine Coon"],
    Rabbit: ["Holland Lop", "Netherland Dwarf", "Lionhead"],
    Bird: ["Parakeet", "Cockatiel", "Canary"],
    Fish: ["Goldfish", "Betta", "Guppy"],
  };

  const animalAges = {
  Dog: ["Puppy", "Young", "Adult", "Senior"],
  Cat: ["Kitten", "Young", "Adult", "Senior"],
  Rabbit: ["Baby / Kit", "Young", "Adult", "Senior"],
  Bird: ["Chick", "Young", "Adult", "Old / Senior"],
  Fish: ["Fry", "Juvenile / Young", "Adult", "Old / Senior"]
};


  return (
    <div className="container">
      <h1>Find a pet for yourself</h1>

      {/* Pet Select */}
      <select value={pet} onChange={(e) => { setPet(e.target.value); setBreed(""); }}>
        <option value="">Select Pet</option>
        {petsTypes.map((p, i) => (
          <option value={p} key={i}>
            {p}
          </option>
        ))}
      </select>

      {/* Breed Select */}
      {pet && petBreeds[pet] && (
        <select value={breed} onChange={(e) => setBreed(e.target.value)} name={`${pet}Type`}>
          <option value="">Select {pet} Breed</option>
          {petBreeds[pet].map((b, i) => (
            <option value={b} key={i}>
              {b}
            </option>
          ))}
        </select>
      )}

            {/* Age Select */}
      {pet && petBreeds[pet] &&  (
        <select value={breed} onChange={(e) => setBreed(e.target.value)} name={`${pet}Type`}>
          <option value="">Select {pet} Breed</option>
          {petBreeds[pet].map((b, i) => (
            <option value={b} key={i}>
              {b}
            </option>
          ))}
        </select>
      )}
    </div>



  );//rerurn bracket
}// function bracket

export default FindPet;



