import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/header/Header';
import Hero from './components/hero/Hero';
import Categories from './components/categories/Categories';
import Reservation from './components/reservation/Reservation';
import Card from './components/cards/Card';
import Chefs from './components/chefs/Chefs';
import MobileApp from './components/mobileapp/MobileApp';
import Footer from './components/footer/Footer';
import ProductDetail from './pages/ProductDetail';

import './App.css';

function App() {
  const [products] = useState([
    { id: 1, name: 'Steaks & BBQ', price: 45, image: '/images/steak.png', rating: 5, desc: 'Premium BBQ steak grilled with secret spices.' },
    { id: 2, name: 'Cheese Pizza', price: 25, image: '/images/pizza.png', rating: 4, desc: 'Classic Italian mozzarella pizza.' },
    { id: 3, name: 'Cocktails', price: 15, image: '/images/drink.png', rating: 5, desc: 'Refreshing tropical summer cocktails.' },
    { id: 4, name: 'Master Burger', price: 18, image: '/images/burger.png', rating: 5, desc: 'Juicy double beef patty with cheese.' }
  ]);

  const [chefs] = useState([
    { id: 1, name: 'Thomas Jack', role: 'Master Chef', img: '/images/chef1.png' },
    { id: 2, name: 'James Steven', role: 'Master Chef', img: '/images/chef2.png' },
    { id: 3, name: 'Robert Fred', role: 'Expert Chef', img: '/images/chef3.png' }
  ]);

  const [categoriesData] = useState([
    { id: 1, title: 'Fresh Food', img: '/images/cat1.jpg' },
    { id: 2, title: 'Cocktail Bar', img: '/images/cat2.jpg' },
    { id: 3, title: 'Private Dining', img: '/images/cat3.jpg' }
  ]);

  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Categories items={categoriesData} />
            
            <section className="featured-section">
              <h4 className="section-subtitle">Our Menu</h4>
              <h2 className="section-title">Featured Dishes</h2>
              <div className="product-grid">
                {products.map(p => <Card key={p.id} item={p} />)}
              </div>
            </section>
            
            <Reservation />
            <Chefs list={chefs} />
            <MobileApp />
          </>
        } />
        <Route path="/product/:id" element={<ProductDetail allProducts={products} />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;