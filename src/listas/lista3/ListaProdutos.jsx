import CardProduto from "./CardProduto";

export default function ListaProdutos({ produtos }) {
  return (
    <div>
      {produtos.map((produto, index) => (
        <CardProduto
          key={index}
          nome={produto.nome}
          preco={produto.preco}
          descricao={produto.descricao}
        />
      ))}
    </div>
  );
}