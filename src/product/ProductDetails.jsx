import { useParams } from 'react-router-dom';
import coffees from '../data/product'
import './Product.css'
import { useState } from 'react';
const ProductDetails = ({ onAddToCart}) => {

    const { productId } = useParams();
    const product = coffees.find(coffee => coffee.id === parseInt(productId));
    const[localQty, setLocalQty] = useState(1)
    const total = localQty * product.price;


    const increase = () => {
        setLocalQty(localQty => localQty + 1)
    }

    const decrease = () => {

        setLocalQty(localQty => localQty > 1 ? localQty - 1 : 1);
    }

    return (
        <>
            <div className="product-detail-container">

                <img className="img" src={product.image} alt={product.name} />
                <div className="product-des">
                    <h1>{product.name}</h1>
                    <p><strong></strong> {product.roast} roast</p>
                    <p><strong></strong>${total}</p>
                    <div className="btn">
                        <button className='btn-add' onClick={() => increase()}>+</button>
                        <p className='btn-event'>{localQty}</p>
                        <button className='btn-sub' onClick={() => decrease()}> - </button>
                    </div>
                    <p><strong></strong>{product.description}</p>
                    <button className="add-to-cart-btn" onClick={() => onAddToCart(product, localQty)}>Add to Cart</button>
                </div>
            </div>
        </>
    )
}

export default ProductDetails
