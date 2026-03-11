import "./Banner.css"
import { useEffect, useState } from "react"

function Banner() {

  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)

  const [coupon, setCoupon] = useState("")
  const [discountPercent, setDiscountPercent] = useState(0)

  const coupons = {
    REACT10: 0.10,
    PROMO20: 0.20,
    BLACK30: 0.30
  }

  // Carrega produto e desconto do localStorage ao iniciar
  useEffect(() => {
    const savedProduct = localStorage.getItem("cartProduct")
    const savedCoupon = localStorage.getItem("cartCoupon")
    const savedDiscount = localStorage.getItem("cartDiscount")

    if (savedProduct) setProduct(JSON.parse(savedProduct))
    if (savedCoupon) setCoupon(savedCoupon)
    if (savedDiscount) setDiscountPercent(Number(savedDiscount))
  }, [])

  function increment() { setQuantity(quantity + 1) }
  function decrement() { if (quantity > 1) setQuantity(quantity - 1) }

  function applyCoupon() {
    const normalizedCoupon = coupon.toUpperCase()
    if (coupons[normalizedCoupon]) {
      const discount = coupons[normalizedCoupon]
      setDiscountPercent(discount)
      localStorage.setItem("cartCoupon", normalizedCoupon)
      localStorage.setItem("cartDiscount", discount)
      alert("Cupom aplicado com sucesso!")
    } else {
      setDiscountPercent(0)
      localStorage.removeItem("cartCoupon")
      localStorage.removeItem("cartDiscount")
      alert("Cupom inválido")
    }
  }

  if (!product) return <p>Carrinho vazio</p>

  const price = Number(product.price)
  const discount = price * discountPercent
  const finalPrice = price - discount
  const subtotal = finalPrice * quantity
  const totalDiscount = discount * quantity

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
                  localStorage.removeItem("cartCoupon")
                  localStorage.removeItem("cartDiscount")
                  setProduct(null)
                  setDiscountPercent(0)
                  setCoupon("")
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
                <span className="unit-price">R$ {finalPrice.toFixed(2)}</span>
                <span className="total-price">R$ {(finalPrice * quantity).toFixed(2)}</span>
              </p>

            </div>

          </div>

          <div className="transport-discount">

            <div className="discount-section">
              <h6>Cupom de desconto</h6>
              <input
                type="text"
                placeholder="Insira seu código"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
              <button onClick={applyCoupon}>OK</button>
              {discountPercent > 0 && (
                <p className="coupon-applied">Cupom aplicado: {discountPercent * 100}%</p>
              )}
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
            <span>R$ {subtotal.toFixed(2)}</span>
          </p>

          <p className="subtotal">
            <span id="font">Frete:</span>
            <span>R$0,00</span>
          </p>

          <p className="subtotal">
            <span id="font">Desconto:</span>
            <span>R$ {totalDiscount.toFixed(2)}</span>
          </p>

          <p className="subtotal">
            <span id="total">Total:</span>
            <span id="total-value">R$ {subtotal.toFixed(2)}</span>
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