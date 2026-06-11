export default function Alerta({ tipo, mensagem }) {
  const estilos = {
    sucesso: { color: "green" },
    erro: { color: "red" },
    aviso: { color: "orange" }
  };

  return (
    <p style={estilos[tipo]}>
      {mensagem}
    </p>
  );
}