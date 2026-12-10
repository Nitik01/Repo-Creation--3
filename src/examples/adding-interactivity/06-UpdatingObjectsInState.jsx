import { useState } from "react";

export default function UpdatingObjectsInState() {
  const [person, setPerson] = useState({
    firstName: "Maya",
    city: "Kathmandu"
  });

  function updateCity(event) {
    // Spread the old object, then replace the city property.
    setPerson({
      ...person,
      city: event.target.value
    });
  }

  return (
    <div>
      <p>Name: {person.firstName}</p>
      <label className="field">
        City
        <input value={person.city} onChange={updateCity} />
      </label>
      <p className="hint">The input updates the city property in a new object.</p>
    </div>
  );
}
