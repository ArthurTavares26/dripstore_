import './Card.css'
import ShoeCard from '../../assets/ShoeCard.png'

function Card({ category, name, price, mark }) {

    const numericPrice = Number(price)
    const discount = numericPrice * 0.3
    const discountedValue = (numericPrice - discount).toFixed(2)

    return (
        <section id='card-section'>   
            <div id='card-box'>
                <div id='card-offer'>
                    <p>30% OFF</p>
                </div>

                <div id='card-image'>
                    <img src={ShoeCard} alt={name} />
                </div>
            </div>

            <div id='card-text'>
                <span id="tenis-span">{category}</span>
                <p id='tenis-p'>{name}</p>
                <p className='text-value'>
                    <span id='span-line'>R$ {numericPrice.toFixed(2)}</span> 
                    {" "}R$ {discountedValue}
                </p>
                <small>{mark}</small>
            </div>
        </section>
    )
}

export default Card