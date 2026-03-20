import React, { useState } from "react";
import "./App.css";

function App() {
  const [yesSize, setYesSize] = useState(1);
  const [celebrate, setCelebrate] = useState(false);

  const handleNoClick = () => {
    setYesSize(prev => prev + 0.5);
  };

  const handleYesClick = () => {
    setCelebrate(true);
  };

  return (
    <div className="container">
      {!celebrate ? (
        <>
          <h1 className="title">Will you marry me? 💖</h1>

          <div className="buttons">
            <button
              className="yes-btn"
              style={{
                transform: `scale(${yesSize})`,
              }}
              onClick={handleYesClick}
            >
              Yes 💍
            </button>

            <button className="no-btn" onClick={handleNoClick}>
              No 😢
            </button>
          </div>
        </>
      ) : (
        <div className="celebration">
          <h1>YAYYY!!! 💕✨</h1>
          <p>You just made the best decision ever 😌</p>
          <div className="hearts">
            {Array.from({ length: 30 }).map((_, i) => (
              <span key={i} className="heart">💖</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;