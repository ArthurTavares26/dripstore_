import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetail.css";

import sapatoBlue from "../../assets/imgProductDetail/sapato-blue.png";
import sapatoGray from "../../assets/imgProductDetail/sapato-gray.png";
import sapatoPink from "../../assets/imgProductDetail/sapato-pink.png";
import sapatoIndigo from "../../assets/imgProductDetail/sapato-indigo.png";
import sapatoYellow from "../../assets/imgProductDetail/sapato-yellow.png";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  const images = [
    { image: sapatoBlue, color: "#e2e3ff" },
    { image: sapatoYellow, color: "#ffe8bc" },
    { image: sapatoGray, color: "#ffc0bc" },
    { image: sapatoPink, color: "#dec699" },
    { image: sapatoIndigo, color: "#e8dfcf" },
  ];

  const [selectedProduct, setSelectedProduct] = useState(images[0]);

  const sizes = [36, 37, 38, 39, 40, 41];

  useEffect(() => {
    fetch(`http://localhost:3000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Erro ao buscar produto:", err));
  }, [id]);

  // 🔥 função para adicionar ao carrinho
  function addToCart() {

    if (!selectedSize) {
      alert("Selecione um tamanho");
      return;
    }

    const cartProduct = {
      id: product.id,
      name: product.name,
      price: product.price,
      description: product.description,
      size: selectedSize,
      image: selectedProduct.image
    };

    localStorage.setItem("cartProduct", JSON.stringify(cartProduct));

    navigate("/cart");
  }

  if (!product) {
    return <p>Carregando produto...</p>;
  }

  const numericPrice = Number(product.price);
  const discount = numericPrice * 0.3;
  const discountedValue = numericPrice - discount;

  return (
    <div id="product-detail-container">

      <div id="product-image">

        <div
          className="product-image-primary"
          style={{ backgroundColor: selectedProduct.color }}
        >
          <img src={selectedProduct.image} alt={product.name} />
        </div>

        <div id="product-image-options">
          {images.map((item, index) => (
            <div
              key={index}
              className={`color-box ${
                selectedProduct.image === item.image ? "active-color" : ""
              }`}
              style={{ backgroundColor: item.color }}
              onClick={() => setSelectedProduct(item)}
            >
              <img src={item.image} alt="Opção" />
            </div>
          ))}
        </div>

      </div>

      <div className="product-info">

        <h1 className="product-title">{product.name}</h1>

        <p className="product-reference">
          {product.category?.name ? product.category.name : "Categoria não informada"} | 
          {product.mark?.name ? product.mark.name : "Marca não informada"} | 
          REF: {product.id}
        </p>

        <div className="product-avaliation">
          <span className="stars">⭐⭐⭐⭐⭐</span>
          <div className="rating-box">{product.rating || 4.7}</div>
          <span className="reviews">
            ({product.reviews || 0} avaliações)
          </span>
        </div>

        <div className="product-price">

          <span className="current-price">
            R$ {discountedValue.toFixed(2)}
          </span>

          <span className="old-price">
            R$ {numericPrice.toFixed(2)}
          </span>

        </div>

        <div className="product-description">
          <p>{product.description}</p>
        </div>

        <div className="product-color">

          <h3>Cor</h3>

          <div className="color-palette">
            {images.map((item, index) => (
              <button
                key={index}
                className={`color-circle ${
                  selectedProduct.image === item.image
                    ? "active-circle"
                    : ""
                }`}
                style={{ backgroundColor: item.color }}
                onClick={() => setSelectedProduct(item)}
              />
            ))}
          </div>

        </div>

        <div className="product-size">

          <h3>Escolha o tamanho</h3>

          <div className="size-container">
            {sizes.map((size) => (
              <button
                key={size}
                className={`size ${
                  selectedSize === size ? "active-size" : ""
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

        </div>

        <button className="add-to-cart" onClick={addToCart}>
          Comprar
        </button>

      </div>

    </div>
  );
}

export default ProductDetail;