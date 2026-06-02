import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = ({ cartCount = 0 }) => {
  const [productCount, setProductCount] = useState(0);

  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    fetch('http://localhost:3000/products')
      .then((res) => res.json())
      .then((data) => setProductCount(data.length))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <style>{`
        .navbar {
          background: linear-gradient(to right, #D98C00, #F4A900);
          padding: 15px 35px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 3px 10px rgba(0,0,0,0.15);
        }

        .logo {
          color: white;
          text-decoration: none;
          font-size: 28px;
          font-weight: bold;
          letter-spacing: 1px;
          transition: 0.3s;
        }

        .logo:hover {
          transform: scale(1.05);
        }

        .nav-links {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .nav-link {
          text-decoration: none;
          color: white;
          font-weight: 600;
          padding: 10px 16px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          background: rgba(255,255,255,0.2);
        }

        .cart-link {
          position: relative;
          text-decoration: none;
          color: white;
          font-weight: 600;
          padding: 10px 16px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .cart-link:hover {
          background: rgba(255,255,255,0.2);
          transform: scale(1.05);
        }

        .cart-badge {
          background: white;
          color: #D98C00;
          border-radius: 50%;
          min-width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: bold;
          position: absolute;
          top: -8px;
          right: -8px;
        }

        .product-info {
          background: #f5f5f5;
          padding: 18px 35px 10px 35px;
          font-size: 18px;
          font-weight: 700;
          color: #555;
        }

        @media (max-width: 600px) {
          .navbar {
            padding: 15px;
          }

          .logo {
            font-size: 22px;
          }

          .nav-link,
          .cart-link {
            padding: 8px 10px;
            font-size: 14px;
          }

          .product-info {
            font-size: 14px;
          }
        }
      `}</style>

      <nav className="navbar">
        <Link to="/" className="logo">
          🛍️ Mağaza
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">
            Ana Sayfa
          </Link>

          <Link to="/sepet" className="cart-link">
            🛒 Sepet
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </Link>
        </div>
      </nav>

      {isHome && (
        <div className="product-info">
          Toplam Ürün Sayısı {productCount}
        </div>
      )}
    </>
  );
};  