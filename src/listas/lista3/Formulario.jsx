export default function Formulario({ titulo, campos }) {
  return (
    <div>
      <h2>{titulo}</h2>

      {campos.map((campo, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder={campo}
          />
        </div>
      ))}
    </div>
  );
}