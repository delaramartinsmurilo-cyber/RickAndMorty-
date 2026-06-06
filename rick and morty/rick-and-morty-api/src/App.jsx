import { useEffect, useState } from "react";
import { api } from "./constants/api";
import { Card } from "./components/cards";
import "./App.css";

function App() {
  const [personagens, setPersonagens] = useState([]);

  useEffect(() => {
    async function buscarPersonagens() {
      const resposta = await api.get("/character");
      setPersonagens(resposta.data.results);
    }

    buscarPersonagens();
  }, []);

  return (
    <div className="container">
      <h1>Rick and Morty</h1>

      {personagens.map((personagem) => (
        <Card
          key={personagem.id}
          imagem={personagem.image}
          nome={personagem.name}
          especie={personagem.species}
          origem={personagem.origin.name}
        />
      ))}
    </div>
  );
}

export default App;