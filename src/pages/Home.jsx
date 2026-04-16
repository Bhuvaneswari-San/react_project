import React, { useEffect, useState } from 'react';
import axios from "axios";
import '../style/stylesheets.css';
import { useCart } from '../context/CartContext';

function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all'); //track active button

  const {addToCart} = useCart();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setFiltered(res.data); //  show all products initially
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      });
  }, []);

  //  Filter functions + set active category
  const showAll = () => {
    setFiltered(products);
    setActiveCategory('all');
  };

  const showMens = () => {
    setFiltered(products.filter(p => p.category === "men's clothing"));
    setActiveCategory('men');
  };

  const showWomens = () => {
    setFiltered(products.filter(p => p.category === "women's clothing"));
    setActiveCategory('women');
  };

  const showJewelry = () => {
    setFiltered(products.filter(p => p.category === "jewelery"));
    setActiveCategory('jewelery');
  };

  const showElectronics = () => {
    setFiltered(products.filter(p => p.category === "electronics"));
    setActiveCategory('electronics');
  };

  return (
    <div className="container" >
      {/* Buttons */}
      <div className="btn-group m-4 flex-wrap " role="group" aria-label="Category filter buttons">
        <button
          className={`btn btn-outline-primary ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={showAll}
        >
          All
        </button>
        <button
          className={`btn btn-outline-primary ${activeCategory === 'men' ? 'active' : ''}`}
          onClick={showMens}
        >
          Men's Clothing
        </button>
        <button
          className={`btn btn-outline-primary ${activeCategory === 'women' ? 'active' : ''}`}
          onClick={showWomens}
        >
          Women's Clothing
        </button>
        <button
          className={`btn btn-outline-primary ${activeCategory === 'jewelery' ? 'active' : ''}`}
          onClick={showJewelry}
        >
          Jewelry
        </button>
        <button
          className={`btn btn-outline-primary ${activeCategory === 'electronics' ? 'active' : ''}`}
          onClick={showElectronics}
        >
          Electronics
        </button>
      </div>

      {/*  Product grid */}
      <div className="product-container d-flex flex-wrap justify-content-center gap-4">
        {filtered.map((product) => (
          <div key={product.id} className="product-card text-center p-2">
            <img
              className="img mt-3 mb-5"
              src={product.image}
              alt={product.title}
              style={{ width: "150px", height: "150px", objectFit: "contain" }}
            />
            <h6>{product.title.slice(0, 25)}...</h6>
            <p>${product.price}</p>
            <button type="button" className="btn btn-primary" onClick={()=>addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
