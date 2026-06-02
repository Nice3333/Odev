import { useState, useEffect } from 'react';

const ProductList = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Hata:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      
      
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '60vh',
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#D98C00',
        }}
      >
        ⏳ Ürünler yükleniyor...
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '20px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        justifyContent: 'center',
      }}
    >
      {products.map((item) => (
        <div
          key={item.id}
          style={{
            backgroundColor: 'white',
            width: '260px',
            padding: '15px',
            borderRadius: '12px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: '100%',
              height: '200px',
              objectFit: 'cover',
              borderRadius: '8px',
            }}
          />

          <div
            style={{
              marginTop: '12px',
              display: 'inline-block',
              backgroundColor: '#F4A900',
              color: 'white',
              padding: '4px 10px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600',
              width: 'fit-content',
            }}
          >
            {item.category}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginTop: '12px',
              gap: '10px',
              minHeight: '50px',
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: '15px',
                flex: 1,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
              }}
              title={item.title}
            >
              {item.title}
            </h3>

            <span
              style={{
                color: '#D98C00',
                fontWeight: 'bold',
                fontSize: '18px',
                whiteSpace: 'nowrap',
              }}
            >
              {item.price} TL
            </span>
          </div>

          <button
            onClick={() => addToCart(item)}
            style={{
              width: '100%',
              padding: '12px',
              background: '#F4A900',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold',
              marginTop: '15px',
              
            }}
          >
            Sepete Ekle
          </button>
        </div>
      ))}
    </div>
    
  );
};

export default ProductList;