import React from 'react'
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

function Cart() {
  const {cart,updateQuantity,removeFromCart,cartTotal} = useCart();

  if(cart.length === 0){
    return(
      <div className="container text-center my-5">
      <h2>Your Cart is Empty!</h2>
      <Link to={'/'} className='btn btn-primary'>Continue Shopping</Link>
    </div>
    )
  }
  return (
    <div className='container my-5'>
      <h2 className="mb-4">Your Cart</h2>
      <div className="mb-4">
        {cart.map(item=>(
          <div className="card mb-3">
            <div className="row g-0">
              <div className="col-md-2">
                <img src={item.image} className='img-fluid rounded-start p-2' alt={item.title} style={{height:'120px',objectFit:'contain'}} />
              </div>

              <div className="col-md-8">
                <div className="card-body">
                  <h5 className="card-text">{item.title}</h5>
                  <p className="card-text text-muted">{item.category}</p>
                  <p className="card-text">${item.price.toFixed(2)}</p>
                </div>
              </div>

              <div className="col-md-2 d-flex flex-column justify-content-center align-items-end pe-3">
                <div className="input-group mb-2">
                  <button className="btn btn-outline-secondary" onClick={()=>updateQuantity(item.id,item.quantity - 1)}>-</button>
                  <input type="text" value={item.quantity} className='form-control text-center' readOnly />
                  <button className="btn btn-outline-secondary" onClick={()=>updateQuantity(item.id,item.quantity + 1)}>+</button>
                </div>
                <button className="btn btn-danger btn-sm" onClick={()=>removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between">
        <h4>Total: ${cartTotal.toFixed(2)}</h4>
        <button className="btn btn-success">Checkout</button>
      </div>
    </div>
  )
}

export default Cart