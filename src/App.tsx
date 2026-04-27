import { useState } from "react";

export default function App() {
  const initialPlayers = Array.from({ length: 32 }, (_, i) => ({
    id: i + 1,
    name: `Jugador ${i + 1}`,
    puntos: 0,
  }));

  const [players, setPlayers] = useState(initialPlayers);

  const addPoints = (id, pts) => {
    setPlayers(
      players.map((p) => (p.id === id ? { ...p, puntos: p.puntos + pts } : p))
    );
  };

  const resetPoints = () => {
    setPlayers(initialPlayers);
  };

  const sortedPlayers = [...players].sort((a, b) => b.puntos - a.puntos);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🏆 Ranking LPN - Sistema de Puntos</h1>

      <button onClick={resetPoints} style={{ marginBottom: "15px" }}>
        🔄 Reiniciar puntos
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
        }}
      >
        {sortedPlayers.map((player, index) => (
          <div
            key={player.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "12px",
              padding: "10px",
              background: index < 3 ? "#fff7cc" : "#fff",
            }}
          >
            <h3>
              #{index + 1} - {player.name}
            </h3>
            <p>
              <strong>Puntos:</strong> {player.puntos}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
              <button onClick={() => addPoints(player.id, 3)}>+3 Win</button>
              <button onClick={() => addPoints(player.id, 2)}>
                +2 Ajustado
              </button>
              <button onClick={() => addPoints(player.id, 1)}>
                +1 Derrota HH
              </button>
              <button onClick={() => addPoints(player.id, 2)}>+2 B&R</button>
              <button onClick={() => addPoints(player.id, 1)}>+1 Bonus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
