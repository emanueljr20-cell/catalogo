import { useEffect, useMemo, useState } from "react";
import ProdutoCard from "../components/ProdutoCard.jsx";
import ProdutoForm from "../components/ProdutoForm.jsx";

function mockFetchProdutos() {
  const dados = [
    {
      id: "1",
      nome: "Creatina Monohidratada",
      preco: 89.9,
      imagem:
        "https://images.unsplash.com/photo-1597076545399-91a3ff0e71b0?auto=format&fit=crop&w=900&q=60",
      descricao: "Aumenta força e desempenho em treinos de alta intensidade.",
    },
    {
      id: "2",
      nome: "Corda de Pular",
      preco: 39.9,
      imagem:
        "https://images.unsplash.com/photo-1514995428455-447d4443fa7f?auto=format&fit=crop&w=900&q=60",
      descricao: "Excelente para cardio, coordenação e condicionamento.",
    },
    {
      id: "3",
      nome: "Kettlebell 12kg",
      preco: 159.9,
      imagem:
        "https://images.unsplash.com/photo-1517964108460-5b7f2e3d84b1?auto=format&fit=crop&w=900&q=60",
      descricao: "Versátil para força, resistência e potência.",
    },
  ];

  return new Promise((resolve) => {
    setTimeout(() => resolve(dados), 900);
  });
}

export default function CatalogoPage() {
  const [loading, setLoading] = useState(true);
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      const data = await mockFetchProdutos();
      if (!alive) return;
      setProdutos(data);
      setLoading(false);
    }

    load();

    return () => {
      alive = false;
    };
  }, []);

  function handleAddProduto(novoProduto) {
    setProdutos((prev) => [novoProduto, ...prev]);
  }

  const total = useMemo(() => produtos.length, [produtos]);

  return (
    <div className="container">
      <header className="header">
        <h1>Catálogo de Produtos</h1>
        <p className="subtitle">
          Total no catálogo: <strong>{total}</strong>
        </p>
      </header>

      <div className="grid">
        <section className="panel">
          <ProdutoForm onAdd={handleAddProduto} />
        </section>

        <section className="panel">
          <h2 className="section-title">Produtos</h2>

          {loading ? (
            <div className="loading">Carregando...</div>
          ) : produtos.length === 0 ? (
            <div className="empty">Nenhum produto cadastrado.</div>
          ) : (
            <div className="cards">
              {produtos.map((p) => (
                <ProdutoCard
                  key={p.id}
                  nome={p.nome}
                  preco={p.preco}
                  imagem={p.imagem}
                  descricao={p.descricao}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
