import "./RelatedProducts.css";
import Card from "../Card/Card";
import { useEffect, useState } from "react";

function RelatedProducts() {
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        const response = await fetch("https://691e5f8abb52a1db22bdb573.mockapi.io/api/products");
        const data = await response.json();
        // Pegamos apenas os 4 primeiros para não poluir a seção de "Relacionados"
        setRelatedProducts(data.slice(0, 4));
      } catch (error) {
        console.error("Erro ao buscar produtos relacionados:", error);
      }
    };

    fetchRelatedProducts();
  }, []);

  return (
    <section className="related-products">
      <div className="descricao">
        <h5 className="titulo">Produtos Relacionados</h5>
        <p className="arrow">
          ver todos <i className="fa-solid fa-arrow-right" style={{ color: '#c92071' }}></i>
        </p>
      </div>

      <section className="cartoes">
        {relatedProducts.map((produto) => (
          <Card
            key={produto.id}
            category={produto.category}
            name={produto.name}
            value={produto.value}
            discountedValue={produto.discountedValue}
            image={produto.image}    // Caso seu componente Card aceite a imagem da API
          />
        ))}
      </section>
    </section>
  );
}

export default RelatedProducts;