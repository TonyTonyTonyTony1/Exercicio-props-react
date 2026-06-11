export default function CardProduto({ nome, preco, descricao }) {
  return (
    <div>
      <h3>{nome}</h3>
      <p>{descricao}</p>
      <strong>R$ {preco}</strong>
    </div>
  );
}