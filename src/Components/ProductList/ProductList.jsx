import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../Card/Card";
import "./ProductList.css";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [brandFilters, setBrandFilters] = useState({});
  const [sortOrder, setSortOrder] = useState("relevant");

  useEffect(() => {
    fetch("http://localhost:3000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);

        // cria filtros automaticamente baseado nas marcas vindas do backend
        const brands = {};
        data.forEach((product) => {
          if (product.mark?.name) {
            brands[product.mark.name] = false;
          }
        });
        setBrandFilters(brands);
      })
      .catch((err) => console.error("Erro ao buscar produtos:", err));
  }, []);

  const handleBrandChange = (e) => {
    const { name, checked } = e.target;
    setBrandFilters((prev) => ({ ...prev, [name]: checked }));
  };

  const getFilteredAndSortedProducts = () => {
    const activeBrands = Object.values(brandFilters).some(Boolean);

    let result = products.filter((product) => {
      const brandMatch = activeBrands
        ? brandFilters[product.mark?.name]
        : true;

      return brandMatch;
    });

    if (sortOrder === "price-asc") {
      result = [...result].sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    } else if (sortOrder === "price-desc") {
      result = [...result].sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    }

    return result;
  };

  const filteredProducts = getFilteredAndSortedProducts();

  return (
    <div className="product-page">
      <aside className="sidebar">
        <h3>Filtrar por</h3>

        <div className="filter-group">
          <h4>Marca</h4>
          {Object.keys(brandFilters).map((brand) => (
            <label key={brand}>
              <input
                type="checkbox"
                name={brand}
                checked={brandFilters[brand]}
                onChange={handleBrandChange}
              />{" "}
              {brand}
            </label>
          ))}
        </div>
      </aside>

      <main className="content">
        <div className="content-header">
          <p>Resultados para "Produtos"</p>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="relevant">Ordenar por: mais relevantes</option>
            <option value="price-asc">Menor preço</option>
            <option value="price-desc">Maior preço</option>
          </select>
        </div>

        <div className="cards-grid">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/productsDetails/${product.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Card
                category={product.category?.name}
                name={product.name}
                price={product.price}
                mark={product.mark?.name}
              />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default ProductList;