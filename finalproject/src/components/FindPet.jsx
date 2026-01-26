// Pet Details Fields

// Pet Name – text input

// User can enter the pet’s name

// Example: "Buddy"

// Pet Type / Species – select dropdown ✔

// Dog, Cat, Rabbit, etc. ✔

// Breed – text input or dropdown ✔

// Optional depending on type ✔

// Age – number input ✔

// In months or years ✔

// Gender – radio buttons ✔

// Male / Female ✔

// Size – select dropdown ✔

// Small / Medium / Large ✔

// Temperament / Personality – checkboxes ✔

// Friendly, Calm, Active, Protective, etc. ✔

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
import "../StylesHomePage/FindPet.css";
import { useNavigate } from "react-router-dom";

function FindPet() {
  const [pet, setPet] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const petsTypes = ["Dog", "Cat", "Rabbit", "Bird", "Fish"];
const navigate = useNavigate();
const fakePets = [
  // 🐶 DOGS
  {
    id: 1,
    name: "Buddy",
    type: "Dog",
    breed: "Labrador Retriever",
    age: "Adult",
    gender: "Male",
    size: "Large",
    trained: "Yes",
    img: "https://images.unsplash.com/photo-1558788353-f76d92427f16",
    desc: "Friendly, playful and great with kids."
  },
  {
    id: 2,
    name: "Rocky",
    type: "Dog",
    breed: "Golden Retriever",
    age: "Young",
    gender: "Male",
    size: "Large",
    trained: "Yes",
    img: "https://images.unsplash.com/photo-1601758123927-1961a8f29d06",
    desc: "Loyal and energetic companion."
  },
  {
    id: 3,
    name: "Bella",
    type: "Dog",
    breed: "French Bulldog",
    age: "Adult",
    gender: "Female",
    size: "Medium",
    trained: "No",
    img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e",
    desc: "Cute, calm and affectionate."
  },
  {
    id: 4,
    name: "Max",
    type: "Dog",
    breed: "Labrador Retriever",
    age: "Puppy",
    gender: "Male",
    size: "Medium",
    trained: "No",
    img: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    desc: "Playful puppy full of love."
  },
  {
    id: 5,
    name: "Daisy",
    type: "Dog",
    breed: "Golden Retriever",
    age: "Senior",
    gender: "Female",
    size: "Large",
    trained: "Yes",
    img: "https://images.unsplash.com/photo-1507149833265-60c372daea22",
    desc: "Gentle and calm senior dog."
  },

  // 🐱 CATS
  {
    id: 6,
    name: "Snow",
    type: "Cat",
    breed: "Persian",
    age: "Young",
    gender: "Female",
    size: "Small",
    trained: "Yes",
    img: "https://media.istockphoto.com/id/633114008/photo/white-persian-cats.jpg",
    desc: "Calm, fluffy and affectionate."
  },
  {
    id: 7,
    name: "Luna",
    type: "Cat",
    breed: "Siamese",
    age: "Kitten",
    gender: "Female",
    size: "Small",
    trained: "No",
    img: "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91",
    desc: "Active and curious."
  },
  {
    id: 8,
    name: "Milo",
    type: "Cat",
    breed: "Maine Coon",
    age: "Adult",
    gender: "Male",
    size: "Large",
    trained: "Yes",
    img: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
    desc: "Big fluffy gentle cat."
  },
  {
    id: 9,
    name: "Coco",
    type: "Cat",
    breed: "Persian",
    age: "Adult",
    gender: "Female",
    size: "Small",
    trained: "Yes",
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
    desc: "Quiet and loving."
  },
  {
    id: 10,
    name: "Leo",
    type: "Cat",
    breed: "Siamese",
    age: "Young",
    gender: "Male",
    size: "Small",
    trained: "No",
    img: "https://images.unsplash.com/photo-1606214174585-fe31582dc6ee",
    desc: "Smart and social cat."
  },

  // 🐰 RABBITS
  {
    id: 11,
    name: "Bunny",
    type: "Rabbit",
    breed: "Holland Lop",
    age: "Young",
    gender: "Female",
    size: "Small",
    trained: "No",
    img: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308",
    desc: "Soft and cute bunny."
  },
  {
    id: 12,
    name: "Oreo",
    type: "Rabbit",
    breed: "Netherland Dwarf",
    age: "Adult",
    gender: "Male",
    size: "Small",
    trained: "Yes",
    img: "https://images.unsplash.com/photo-1556838803-cc94986c63a0",
    desc: "Tiny and energetic."
  },
  {
    id: 13,
    name: "Fluffy",
    type: "Rabbit",
    breed: "Lionhead",
    age: "Young",
    gender: "Female",
    size: "Small",
    trained: "No",
    img: "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc57",
    desc: "Beautiful mane and calm."
  },
  {
    id: 14,
    name: "Snowball",
    type: "Rabbit",
    breed: "Holland Lop",
    age: "Adult",
    gender: "Male",
    size: "Small",
    trained: "Yes",
    img: "https://images.unsplash.com/photo-1548767797-d8c844163c4c",
    desc: "Friendly lap bunny."
  },
  {
    id: 15,
    name: "Peanut",
    type: "Rabbit",
    breed: "Netherland Dwarf",
    age: "Kit",
    gender: "Female",
    size: "Small",
    trained: "No",
    img: "https://images.unsplash.com/photo-1601758173925-1961a8f29d06",
    desc: "Playful baby rabbit."
  }
];


const handleSearch = () => {
  const scoredPets = fakePets.map(p => {
    let score = 0;

    if (pet && p.type === pet) score += 3;
    if (breed && p.breed === breed) score += 3;
    if (age && p.age === age) score += 2;

    return { ...p, score };
  });

  const filtered = scoredPets
    .filter(p => p.score > 0)
    .sort((a, b) => b.score - a.score);

  navigate("/searched", { state: { results: filtered } });
};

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
    Fish: ["Fry", "Juvenile / Young", "Adult", "Old / Senior"],
  };
  const genders = ["Male", "Female", "Unknown"];

  const size = ["Small", "Medium", "Large"];

  const personality = [
    "Friendly",
    "Playful",
    "Calm",
    "Active",
    "Shy",
    "Protective",
    "Affectionate",
    "Independent",
    "Good with kids",
    "Good with other pets",
  ];
  const trained = ["Yes", "No"];
  // const adoptionCenters = [
  //   "Happy Paws Shelter",
  //   "Furry Friends Rescue",
  //   "City Animal Care",
  //   "Safe Haven Pet Rescue",
  //   "Paws & Hearts Adoption Center"
  // ];

  return (
    <div>
      <div className="heading">
        <h1>Find a pet for yourself</h1>
      </div>
      <div className="findpetBox">
        {/* Row 1 */}
        <div className="formRow">
         {/* Pet */}
  <select
    className="inputBox"
    value={pet}
    onChange={(e) => {
      setPet(e.target.value);
      setBreed("");
      setAge("");
    }}
  >
    <option value="">Select Pet</option>
    {petsTypes.map((p, i) => (
      <option value={p} key={i}>{p}</option>
    ))}
  </select>

          {pet && petBreeds[pet] && (
       <select
    className="inputBox"
    value={breed}
    disabled={!pet}
    onChange={(e) => setBreed(e.target.value)}
  >
    <option value="">
      {pet ? `Select ${pet} Breed` : "Select Breed"}
    </option>
    {(petBreeds[pet] || []).map((b, i) => (
      <option value={b} key={i}>{b}</option>
    ))}
  </select>
          )}
          {/* Row 2 */}
          <div className="formRow">
            {pet && animalAges[pet] && (
              <select
                value={age}
                className="inputBox"
                onChange={(e) => setAge(e.target.value)}
              >
                <option value="">Select {pet} Age</option>
                {animalAges[pet].map((age, i) => (
                  <option value={age} key={i}>
                    {age}
                  </option>
                ))}
              </select>
            )}

            <select className="inputBox">
              {genders.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 3 */}
        <div className="formRow-t ">
          <select className="inputBox">
            <option value="">Trained</option>
            {trained.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <div className="one">
            <select className="inputBox">
              {size.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          {/* Row 4 */}
          <div className="formRow">
            <div className="boxone">
              <div className="checkboxGroup">
                {personality.map((p, i) => (
                  <label key={i}>
                    <input type="checkbox" value={p} />
                    {p}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
     <button className="btnfind" onClick={handleSearch}>
  Find My Perfect Pet
</button>

      </div>
    </div>
  );
}

export default FindPet;
