import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Coffee, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = ({setQuery, totalQty}) => {

  const navigate = useNavigate()

  const handleInputChange=(e)=>{
    setQuery(e.target.value)
    navigate('/shop')
  }

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo-link">
          <Coffee className="navbar-logo-icon" />
          <span className="navbar-logo-text">kafé</span>
        </Link>
      </div>

      <ul className="navbar-center">
        <li className="navbar-item">
          <Link to="/">Home</Link>
        </li>
        <li className="navbar-item">
          <Link to="/shop">Shop</Link>
        </li>

      </ul>

      <div className="navbar-right">
        <div className="search-container">
          <Search className="search-icon" />
          <input type="text"
            placeholder="Search..."
            className="search-input"
            onChange={handleInputChange}
          />
          
        </div>

        <Link to="/cart">
          <ShoppingBag className="navbar-cart-icon" />
          <span className='bag-num'>{totalQty}</span>
        </Link>
      </div>


    </nav>
  );
};

export default Navbar;
