import { useEffect, useState } from "react";
import Card from "../Card/Card";
import "./ProductList.css";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [brandFilters, setBrandFilters] = useState({
    Adidas: false,
    Nike: false,
    Puma: false,
    "K-Swiss": false,
    Asics: false,
    "New Balance": false,
  });
  const [genderFilters, setGenderFilters] = useState({
    Masculino: false,
    Feminino: false,
    Unissex: false,
  });
  const [sortOrder, setSortOrder] = useState("relevant");

  useEffect(() => {
    fetch("https://691e5f8abb52a1db22bdb573.mockapi.io/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Erro ao buscar produtos:", err));
  }, []);

  const handleBrandChange = (e) => {
    const { name, checked } = e.target;
    setBrandFilters((prev) => ({ ...prev, [name]: checked }));
  };

  const handleGenderChange = (e) => {
    const { name, checked } = e.target;
    setGenderFilters((prev) => ({ ...prev, [name]: checked }));
  };

  const getFilteredAndSortedProducts = () => {
    const activeBrands = Object.values(brandFilters).some(Boolean);
    const activeGenders = Object.values(genderFilters).some(Boolean);

    let result = products.filter((product) => {
      // Extrai marca e gênero do campo "name"
      const brandMatch = activeBrands
        ? Object.keys(brandFilters).some(
            (brand) => brandFilters[brand] && product.name.includes(brand),
          )
        : true;

      const genderMatch = activeGenders
        ? Object.keys(genderFilters).some(
            (gender) => genderFilters[gender] && product.name.includes(gender),
          )
        : true;

      return brandMatch && genderMatch;
    });

    if (sortOrder === "price-asc") {
      result = [...result].sort(
        (a, b) => a.discountedValue - b.discountedValue,
      );
    } else if (sortOrder === "price-desc") {
      result = [...result].sort(
        (a, b) => b.discountedValue - a.discountedValue,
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

        <div className="filter-group">
          <h4>Gênero</h4>
          {Object.keys(genderFilters).map((gender) => (
            <label key={gender}>
              <input
                type="checkbox"
                name={gender}
                checked={genderFilters[gender]}
                onChange={handleGenderChange}
              />{" "}
              {gender}
            </label>
          ))}
        </div>
      </aside>

      <main className="content">
        <div className="content-header">
          <p>Resultados para "Tênis"</p>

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
            <Card
              key={product.id}
              category={product.category}
              name={product.name}
              value={product.value}
              discountedValue={product.discountedValue}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default ProductList;
