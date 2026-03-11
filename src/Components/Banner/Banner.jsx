import "./Banner.css"
import { useEffect, useState } from "react"

function Banner() {

  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const savedProduct = localStorage.getItem("cartProduct")

    if (savedProduct) {
      setProduct(JSON.parse(savedProduct))
    }
  }, [])

  function increment() {
    setQuantity(quantity + 1)
  }

  function decrement() {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  if (!product) {
    return <p>Carrinho vazio</p>
  }

  const price = Number(product.price)
  const discount = price * 0.3
  const finalPrice = price - discount

  const subtotal = finalPrice * quantity

  return (
    <>
      <section className="cart-section">

        <div className="div-cart">

          <div className="my-cart">
            <span>MEU CARRINHO</span>
            <span>QUANTIDADE</span>
            <span>UNITÁRIO</span>
            <span>TOTAL</span>
          </div>

          <div className="products">

            <img src={product.image} alt={product.name} />

            <div className="product-description">
              <p>{product.name}</p>
              <p>Tamanho: {product.size}</p>
            </div>

            <div className="product-counter">

              <div id="div-quantity">
                <button id="btn-less" onClick={decrement}>−</button>
                <span id="value">{quantity}</span>
                <button id="btn-more" onClick={increment}>+</button>
              </div>

              <a
                href="#"
                id="remove-item"
                onClick={() => {
                  localStorage.removeItem("cartProduct")
                  setProduct(null)
                }}
              >
                Remover Item
              </a>

            </div>

            <div className="price">

              <p className="old-price">
                <span>R$ {price.toFixed(2)}</span>
                <span>R$ {(price * quantity).toFixed(2)}</span>
              </p>

              <p className="current-price">
                <span>R$ {finalPrice.toFixed(2)}</span>
                <span>R$ {(finalPrice * quantity).toFixed(2)}</span>
              </p>

            </div>

          </div>

          <div className="transport-discount">

            <div className="discount-section">
              <h6>Cupom de desconto</h6>
              <input type="text" placeholder="Insira seu código" />
              <button>OK</button>
            </div>

            <div className="shipping-section">
              <h6>Calcular frete</h6>
              <input type="text" placeholder="Insira seu CEP" />
              <button>OK</button>
            </div>

          </div>

        </div>

        <div className="div-summary">

          <p>RESUMO</p>

          <p className="subtotal">
            <span id="font">Subtotal:</span>
            <span>R$ {(finalPrice * quantity).toFixed(2)}</span>
          </p>

          <p className="subtotal">
            <span id="font">Frete:</span>
            <span>R$0,00</span>
          </p>

          <p className="subtotal">
            <span id="font">Desconto:</span>
            <span>R$ {(discount * quantity).toFixed(2)}</span>
          </p>

          <p className="subtotal">
            <span id="total">Total:</span>
            <span id="total-value">R$ {(finalPrice * quantity).toFixed(2)}</span>
          </p>

          <p className="part">
            ou 10x de {(subtotal / 10).toFixed(2)} sem juros
          </p>

          <button id="orange-button">Continuar</button>

        </div>

      </section>
    </>
  )
}

export default Banner