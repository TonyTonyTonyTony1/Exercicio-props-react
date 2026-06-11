export default function BotaoCustomizado({ texto, cor, tamanho }) {
  return (
    <button
      style={{
        backgroundColor: cor,
        fontSize: tamanho,
        padding: "10px",
      }}
    >
      {texto}
    </button>
  );
}