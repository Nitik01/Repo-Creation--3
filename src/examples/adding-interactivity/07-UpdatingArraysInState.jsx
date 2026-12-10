import { useState } from "react";

export default function UpdatingArraysInState() {
  const [fruits, setFruits] = useState(["Apple", "Banana"]);
  const [fruitName, setFruitName] = useState("");

  function addFruit(event) {
    event.preventDefault();
    const cleanedName = fruitName.trim();

    if (cleanedName === "") return;

    // Create a new array containing the old items and the new item.
    setFruits([...fruits, cleanedName]);
    setFruitName("");
  }

  function removeFruit(fruitToRemove) {
    // filter returns a new array without the selected item.
    setFruits(fruits.filter((fruit) => fruit !== fruitToRemove));
  }

  return (
    <div>
      <form className="example-row" onSubmit={addFruit}>
        <input
          value={fruitName}
          onChange={(event) => setFruitName(event.target.value)}
          placeholder="Fruit name"
          aria-label="Fruit name"
        />
        <button type="submit">Add fruit</button>
      </form>
      {fruits.length === 0 ? (
        <p className="hint">The fruit list is empty.</p>
      ) : (
        <ul className="simple-list">
          {fruits.map((fruit) => (
            <li key={fruit}>
              {fruit}
              <button className="small danger" onClick={() => removeFruit(fruit)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
