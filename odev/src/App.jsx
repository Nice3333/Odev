import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import { Navbar } from './component/Navbar';
import ProductList from './component/ProductList';
import Cart from './component/Cart';
import Notification from './component/Notification';

import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/cart')
      .then((res) => res.json())
      .then((data) => setCartItems(data))
      .catch((err) => console.error(err));
  }, []);

  const addToCart = async (product) => {
    try {
      const newItem = {
        ...product,
        quantity: 1,
      };

      const response = await fetch(
        'http://localhost:3000/cart',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newItem),
        }
      );

      const data = await response.json();

      setCartItems((prev) => [...prev, data]);

      setNotification(
        `"${product.title}" sepete eklendi`
      );

      setTimeout(() => {
        setNotification('');
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await fetch(
        `http://localhost:3000/cart/${id}`,
        {
          method: 'DELETE',
        }
      );

      setCartItems((prev) =>
        prev.filter((item) => item.id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  const updateQuantity = (id, amount) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + amount;

          return {
            ...item,
            quantity: newQty > 0 ? newQty : 1,
          };
        }

        return item;
      })
    );
  };

  return (
    <>
      <Navbar
        cartCount={cartItems.length}
      />

      <Notification message={notification} />

      <Routes>
        <Route
          path="/"
          element={
            <ProductList
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/sepet"
          element={
            <Cart
              cartItems={cartItems}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;