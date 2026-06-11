export default function PaginaDinamica({
  titulo,
  subtitulo,
  conteudo,
  rodape
}) {
  return (
    <div>
      <header>
        <h1>{titulo}</h1>
        <h3>{subtitulo}</h3>
      </header>

      <main>
        <p>{conteudo}</p>
      </main>

      <footer>
        <p>{rodape}</p>
      </footer>
    </div>
  );
}