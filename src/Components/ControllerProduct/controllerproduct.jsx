import { useEffect, useState } from "react";
import "./controllerproduct.css";

const PRODUCT_API = "http://localhost:3000/api/products";
const MARK_API = "http://localhost:3000/api/marks";
const CATEGORY_API = "http://localhost:3000/api/categories";

function ProductManager() {

  const [products, setProducts] = useState([]);
  const [marks, setMarks] = useState([]);
  const [categories, setCategories] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    markId: "",
    categoryId: ""
  });

  const fetchProducts = async () => {
    const res = await fetch(PRODUCT_API);
    const data = await res.json();
    setProducts(data);
  };

  const fetchMarks = async () => {
    const res = await fetch(MARK_API);
    const data = await res.json();
    setMarks(data);
  };

  const fetchCategories = async () => {
    const res = await fetch(CATEGORY_API);
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchMarks();
    fetchCategories();
  }, []);

  const openCreate = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      markId: "",
      categoryId: ""
    });

    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (product) => {

    setForm({
      name: product.name,
      description: product.description || "",
      price: product.price,
      markId: product.markId,
      categoryId: product.categoryId
    });

    setEditingId(product.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `${PRODUCT_API}/${editingId}`
      : PRODUCT_API;

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    setShowForm(false);
    fetchProducts();
  };

  const deleteProduct = async (id) => {

    if (!window.confirm("Deseja excluir este produto?")) return;

    await fetch(`${PRODUCT_API}/${id}`, {
      method: "DELETE"
    });

    fetchProducts();
  };

  return (
    <section className="product-manager">

      <div className="header">

        <h1 className="title">Gerenciamento de Produtos</h1>

        <button className="btn create" onClick={openCreate}>
          Novo Produto
        </button>

      </div>

      {showForm && (

        <form className="product-form" onSubmit={handleSubmit}>

          <h2 className="form-title">
            {editingId ? "Editar Produto" : "Novo Produto"}
          </h2>

          <input
            className="form-input"
            type="text"
            placeholder="Nome"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <textarea
            className="form-textarea"
            placeholder="Descrição"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            className="form-input"
            type="number"
            placeholder="Preço"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
            required
          />

          <select
            className="form-select"
            value={form.markId}
            onChange={(e) =>
              setForm({ ...form, markId: Number(e.target.value) })
            }
            required
          >

            <option value="">Selecione a Marca</option>

            {marks.map((mark) => (
              <option key={mark.id} value={mark.id}>
                {mark.name}
              </option>
            ))}

          </select>

          <select
            className="form-select"
            value={form.categoryId}
            onChange={(e) =>
              setForm({ ...form, categoryId: Number(e.target.value) })
            }
            required
          >

            <option value="">Selecione a Categoria</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}

          </select>

          <div className="form-actions">

            <button className="btn save">
              Salvar
            </button>

            <button
              type="button"
              className="btn cancel"
              onClick={() => setShowForm(false)}
            >
              Cancelar
            </button>

          </div>

        </form>

      )}

      <table className="product-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Preço</th>
            <th>Marca</th>
            <th>Categoria</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>

          {products.map((product) => (

            <tr key={product.id}>

              <td>{product.id}</td>

              <td>{product.name}</td>

              <td>{product.description}</td>

              <td>R$ {product.price}</td>

              <td>{product.mark?.name}</td>

              <td>{product.category?.name}</td>

              <td className="table-actions">

                <button
                  className="btn edit"
                  onClick={() => openEdit(product)}
                >
                  Editar
                </button>

                <button
                  className="btn delete"
                  onClick={() => deleteProduct(product.id)}
                >
                  Excluir
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </section>
  );
}

export default ProductManager;