import { useState, useRef } from "react";
import "./App.css";

function App() {
  const cardRef = useRef(null);

  const [noPosition, setNoPosition] = useState({ top: 0, left: 0 });
  const [noMoved, setNoMoved] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);

  const moveNoButton = () => {
    const card = cardRef.current;

    if (!card) return;

    const cardRect = card.getBoundingClientRect();

    const buttonWidth = 120;
    const buttonHeight = 50;

    const maxTop = cardRect.height - buttonHeight - 20;
    const maxLeft = cardRect.width - buttonWidth - 20;

    setNoMoved(true);
    setNoPosition({
      top: Math.random() * maxTop,
      left: Math.random() * maxLeft,
    });
  };

  const hearts = Array.from({ length: 60 });

  return (
    <div className="container">
      <div className="card" ref={cardRef}>
        {!yesClicked ? (
          <>
            <h1>Shanani Will you be my Valentine? 💖</h1>

            <div className="button-row">
              <button className="yes" onClick={() => setYesClicked(true)}>
                Yes 💕
              </button>

              <button
                className={`no ${noMoved ? "absolute" : ""}`}
                style={noMoved ? noPosition : {}}
                onMouseEnter={moveNoButton}
              >
                No 💔
              </button>
            </div>

            <footer>
              <p>"No" seems a bit shy</p>
            </footer>
          </>
        ) : (
          <>
            <h1 className="love-text">I knew you’d say YES! 💘</h1>

            <div className="hearts">
              {hearts.map((_, i) => (
                <span
                  key={i}
                  style={{
                    left: Math.random() * 100 + "%",
                    fontSize: Math.random() * 30 + 20 + "px",
                    animationDuration: Math.random() * 3 + 3 + "s",
                  }}
                >
                  💖
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
