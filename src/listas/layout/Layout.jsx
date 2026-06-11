import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";

export default function Layout({ titulo, conteudo, ano }) {
  return (
    <div>
      <Header titulo={titulo} />
      <Main conteudo={conteudo} />
      <Footer ano={ano} />
    </div>
  );
}