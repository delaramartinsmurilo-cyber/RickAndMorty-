export const Card = ({ imagem, nome, especie, origem }) => {
  return (
    <div className="card">
      <img src={imagem} alt={nome} />

      <h3>{nome}</h3>

      <p>Espécie: {especie}</p>

      <p>Origem: {origem}</p>
    </div>
  );
};