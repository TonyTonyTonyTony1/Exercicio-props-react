export default function Comentario({ autor, mensagem }) {
  return (
    <div>
      <strong>{autor}</strong>
      <p>{mensagem}</p>
    </div>
  );
}