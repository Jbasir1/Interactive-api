import { useState } from 'react';
import '../App.css';

const DbzCard = ({ character }) => {
  const [showDetails, setShowDetails] = useState(false);

  const handleOpenDetails = () => setShowDetails(true);
  const handleCloseDetails = () => setShowDetails(false);

  return (
    <div className="card">
      {character.image && (
        <img className="card-image" src={character.image} alt={character.name} />
      )}
      <div className="card-body">
        <h2>{character.name}</h2>
        <button className="card-button" onClick={handleOpenDetails}>
          View Details
        </button>
      </div>

      {showDetails && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={handleCloseDetails}>&times;</span>
            {character.image && (
              <img className="modal-image" src={character.image} alt={character.name} />
            )}
            <h2>{character.name}</h2>
            <p>{character.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DbzCard;