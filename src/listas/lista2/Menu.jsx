export default function Menu({ itens }) {
  return (
    <ul>
      {itens.map((item, index) => (
        <li key={index}>
          <a href="#">{item}</a>
        </li>
      ))}
    </ul>
  );
}