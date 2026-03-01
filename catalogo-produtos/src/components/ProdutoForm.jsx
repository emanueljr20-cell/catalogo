import { useMemo, useState } from "react";

const initialForm = {
  nome: "",
  preco: "",
  imagem: "",
  descricao: "",
};

export default function ProdutoForm({ onAdd }) {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  const errors = useMemo(() => {
    const e = {};
    if (!form.nome.trim()) e.nome = "Nome é obrigatório.";
    if (form.preco === "" || Number(form.preco) <= 0) e.preco = "Preço deve ser maior que 0.";
    if (!form.descricao.trim()) e.descricao = "Descrição é obrigatória.";
    return e;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;

    const novoProduto = {
      id: crypto.randomUUID(),
      nome: form.nome.trim(),
      preco: Number(form.preco),
      imagem: form.imagem.trim(),
      descricao: form.descricao.trim(),
    };

    onAdd(novoProduto);
    setForm(initialForm);
    setTouched(false);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="section-title">Cadastrar produto</h2>

      <div className="field">
        <label htmlFor="nome">Nome do produto *</label>
        <input
          id="nome"
          name="nome"
          value={form.nome}
          onChange={handleChange}
          placeholder="Ex: Whey Protein"
        />
        {touched && errors.nome && <small className="error">{errors.nome}</small>}
      </div>

      <div className="field">
        <label htmlFor="preco">Preço (R$) *</label>
        <input
          id="preco"
          name="preco"
          type="number"
          step="0.01"
          min="0"
          value={form.preco}
          onChange={handleChange}
          placeholder="Ex: 129.90"
        />
        {touched && errors.preco && <small className="error">{errors.preco}</small>}
      </div>

      <div className="field">
        <label htmlFor="imagem">URL da imagem (opcional)</label>
        <input
          id="imagem"
          name="imagem"
          value={form.imagem}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>

      <div className="field">
        <label htmlFor="descricao">Descrição *</label>
        <textarea
          id="descricao"
          name="descricao"
          rows={4}
          value={form.descricao}
          onChange={handleChange}
          placeholder="Descreva o produto..."
        />
        {touched && errors.descricao && <small className="error">{errors.descricao}</small>}
      </div>

      <button className="btn" type="submit">
        Adicionar ao catálogo
      </button>
    </form>
  );
}
