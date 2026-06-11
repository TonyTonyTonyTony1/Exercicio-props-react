export default function CardComImagem({ imagem, titulo, texto }) {
  return (
    <div>
      <img src={imagem} alt={titulo} width="200" />
      <h3>{titulo}</h3>
      <p>{texto}</p>
    </div>
  );
}