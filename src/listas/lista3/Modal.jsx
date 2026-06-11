export default function Modal({ titulo, conteudo, rodape }) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "15px",
        width: "300px"
      }}
    >
      <h2>{titulo}</h2>

      <div>
        {conteudo}
      </div>

      <footer>
        {rodape}
      </footer>
    </div>
  );
}