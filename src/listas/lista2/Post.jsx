export default function Post({ titulo, autor, conteudo }) {
  return (
    <div>
      <h3>{titulo}</h3>
      <small>{autor}</small>
      <p>{conteudo}</p>
    </div>
  );
}