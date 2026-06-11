export default function Dashboard({ titulo, usuario, notificacoes }) {
  return (
    <div>
      <h1>{titulo}</h1>

      <h2>Usuário: {usuario}</h2>

      <p>Notificações: {notificacoes}</p>
    </div>
  );
}