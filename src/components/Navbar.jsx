import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import {useCart} from '../context/CartContext'

const Navbar = () => {
  const { cart } = useCart(); 
   // 👈 COPY THIS LINE HERE
  return (

    <nav className="navbar navbar-expand-lg bg-success">
      <div className="container-fluid">
        {/* 🔹 Navbar Brand */}
        <Link className="navbar-brand text-light fs-4 fw-5" to="#">
         <i className="bi bi-shop me-2"></i>Ecommerce</Link>

        {/* 🔹 Toggler Button */}  
        <button className="navbar-toggler bg-success"
          type="button" data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation">

          <span className="navbar-toggler-icon"></span>
        </button>

        {/* 🔹 Navbar Links */}

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 gap-lg-5 mb-lg-0" >
            <li className="nav-item">
              <Link className="nav-link active text-light" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/cart">Cart</Link>
            </li>
            
          </ul>
        
        <div className='d-flex'>
          <Link to ="/cart" className='btn btn-outline-light position-relative'>
          <i className="bi bi-cart4"></i>
          <span className='position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger'>
            {cart.reduce((total,item)=> total + item.quantity , 0 )}
          </span>
          </Link>
        </div>
      </div>
      </div>
    </nav>)

}

export default Navbar