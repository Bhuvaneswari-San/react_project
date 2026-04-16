import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path='/' element={<><Home /><Footer /></>} />
          <Route path='/cart' element={<Cart />} />
        </Routes>

      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
