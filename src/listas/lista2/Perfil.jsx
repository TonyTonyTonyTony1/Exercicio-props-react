export default function Perfil({ nome, email, foto }) {
  return (
    <div>
      <img src={foto} alt={nome} width="120" />
      <h3>{nome}</h3>
      <p>{email}</p>
    </div>
  );
}