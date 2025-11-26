import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Shop from './Pages/Shop'
import Navbar from './components/Navbar'
import ProductDetails from './product/ProductDetails'


function App() {
  const [cart, setCart] = useState([])
  const[query, setQuery] = useState('')
  const[qty, setQty] = useState(1)

  const addToCart = (product, qty) => {

    if (cart.find((cartItem) => cartItem.id === product.id)) {
      setCart((cart) =>
        cart.map((cartItem) =>
          cartItem.id === product.id
            ? {
              ...cartItem,
              qty: cartItem.qty + qty
            } :
            cartItem
        )
      )
      return;
    }
    setCart((cart) => [...cart, { ...product, qty: qty }])
  }

  const handleIncrement = (id) => {
    setCart(cart =>
      cart.map(item =>
        item.id === id
          ? { ...item, qty: item.qty + qty }
          :
          item
      )
    )
  }

  const handleDecrement = (id) => {
    setCart((cart =>
      cart.map(item=>
        item.id ===id
        ? {...item, qty: item.qty -qty }
        : item
      )
      .filter(item=>item.qty>0)
    ))
  }

  const totalQty = cart.reduce((acc, item)=>acc + item.qty, 0)



 


  return (
    <>
      <Navbar  setQuery={setQuery} totalQty={totalQty} />
      <Routes>
        <Route path="/" element={<Home onAddToCart={addToCart}/>} />
        <Route path="/shop" element={<Shop onAddToCart={addToCart} query={query} />} />
        <Route path="/product/:productId" element={<ProductDetails  onAddToCart={addToCart} />} />
        <Route path="/cart" element={<Cart setCart={setCart}cart={cart} handleDecrement={handleDecrement} handleIncrement={handleIncrement} />} />
      </Routes>
    </>
  )
}

export default App
