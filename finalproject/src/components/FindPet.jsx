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

function FindPet () {

const petTypes = ["Dog", "Cat", "Rabbit", "Bird", "Fish"];


    return(
<div className="container"> 
<h1>Find a pet for your self</h1>
<select>
 {   petsTypes.map((pet) =>git status
)}
    <option value="Type">Type</option>
</select>
</div>
    )
}

export default FindPet