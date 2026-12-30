import WebSocket from "ws";

const ws = new WebSocket(
  "wss://sim3.psim.us/showdown/websocket"
);

ws.on("open", () => {
  console.log("Connexion à Pokémon Showdown réussie !");
});

ws.on("message", (data) => {
  console.log(data.toString());
});

ws.on("error", (error) => {
  console.error("Erreur :", error.message);
});

ws.on("close", () => {
  console.log("Connexion fermée.");
});
