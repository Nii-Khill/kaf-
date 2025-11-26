import coffees from '../data/product'
import { Link } from 'react-router-dom'
import './shop.css'
import { useEffect, useState } from 'react'
const Shop = ({ onAddToCart, query=""}) => {

  const[filtered, setFiltered] = useState(coffees)

  const keys= ["name", "roast" ]
  
   
  useEffect(()=>{
     const searchFilter = coffees.filter(coffee => keys.some(key=> coffee[key].toLowerCase().includes(query.toLowerCase())))
    setFiltered(searchFilter);
  },[query])
  
  return (

    <>

    <p className='total-items'>Items({coffees.length})</p>
      <div className='shop-container'>
        
        {filtered.map((coffee) => (
          
          <div className="shop-card" key={coffee.id}>
            <div className="image-wrapper">
              <Link to={`/product/${coffee.id}`} style={{ display: 'block', width: '100%', height: '100%' }}>
                <img src={coffee.image} alt={coffee.name} />
              </Link>


              <button
                className="add-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onAddToCart(coffee, 1)
                }}
              >+</button>
            </div>

            <p className='coffee-name'>
              {coffee.name}<br />
              <span className="price">${coffee.price}</span>
            </p>
            <p className="coffee-roast"><strong>Roast:</strong> {coffee.roast}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default Shop;
