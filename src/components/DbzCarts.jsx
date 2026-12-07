import React from "react";
import DbzCard from "./DbzCard";

function DbzContainer({ characters }) {
  if (!characters || characters.length === 0) {
    return <div>No characters available.</div>;
  }

  return (
    <div>
      <h1>Dragon Ball Characters</h1>
      <ul className="card-grid">
        {characters.map((character, index) => (
          <li key={character.id ?? index}>
            <DbzCard character={character} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DbzContainer;