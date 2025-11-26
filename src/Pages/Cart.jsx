import { Trash } from 'lucide-react';
import './cart.css'

const Cart = ({ cart, handleIncrement, handleDecrement,setCart }) => {
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const checkoutBtn =()=>{
    alert("Congrats you have made it to checkout. Thanks for coming through!!!")
  }

  const removeBtn=(id)=>{
   setCart(cart.filter((items)=> items.id !==id))


  }

  return (
    <div className="cart-container">

      <div className="cart-items">
        {
          cart.map(item => (
            <div className="items" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="item-info">
                <h2>{item.name}</h2>
                <p className='roast'>{item.roast} roast</p>
                <div className="btn">
                  <button onClick={() => handleDecrement(item.id)}>-</button>
                  <p className="quantity">{item.qty}</p>
                  <button onClick={() => handleIncrement(item.id)}>+</button>
                </div>
              </div>
              <p className="price"><b>${item.price * item.qty}</b></p>
              <button className='remove-btn' onClick={()=>removeBtn(item.id)}>
                <Trash className='remove-item'/>  
              </button>
            </div>
          ))
        }
      </div>

      {totalPrice === 0 ? (
        <div className="empty-cart">
          <h1>Your cart is empty 😢</h1>
        </div>
      ) : (
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <p>Subtotal: <span>${totalPrice}</span></p>
          <p>Shipping: <span>$5</span></p>
          <p>Total: <span>${totalPrice + 5}</span></p>
          <button className="checkout-btn" onClick={checkoutBtn}>Checkout</button>
        </div>
      )}


    </div>
  )
}

export default Cart
