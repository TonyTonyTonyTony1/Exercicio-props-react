export default function Aluno({ nome, nota }) {
  return (
    <div>
      <h3>{nome}</h3>
      <p>Nota: {nota}</p>

      {nota >= 7 ? (
        <span>Aprovado</span>
      ) : (
        <span>Reprovado</span>
      )}
    </div>
  );
}