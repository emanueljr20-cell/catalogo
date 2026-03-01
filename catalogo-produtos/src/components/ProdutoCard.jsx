export default function ProdutoCard({ nome, preco, imagem, descricao }) {
  const precoFormatado = Number(preco).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <article className="card">
      <div className="card__image">
        {imagem ? (
          <img src={imagem} alt={nome} />
        ) : (
          <div className="placeholder">Sem imagem</div>
        )}
      </div>

      <div className="card__body">
        <h3 className="card__title">{nome}</h3>
        <p className="card__price">{precoFormatado}</p>
        <p className="card__desc">{descricao}</p>
      </div>
    </article>
  );
}
