export default function ListaFiltrada({ lista, criterio }) {
  const itensFiltrados = lista.filter((item) =>
    item.includes(criterio)
  );

  return (
    <ul>
      {itensFiltrados.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}