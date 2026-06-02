import React from 'react';

const Cart = ({
  cartItems,
  removeFromCart,
  updateQuantity,
}) => {
  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <div
      style={{
        padding: '40px',
        maxWidth: '800px',
        margin: '0 auto',
      }}
    >
      <h2
        style={{
          fontSize: '32px',
          marginBottom: '20px',
        }}
      >
        Sepetim
      </h2>

      {cartItems.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '40px',
            background: 'white',
            borderRadius: '12px',
          }}
        >
          <p>Sepetiniz boş</p>
        </div>
      ) : (
        <>
          <div
            style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow:
                '0 4px 12px rgba(0,0,0,0.1)',
            }}
          >
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '20px',
                  borderBottom:
                    '1px solid #eee',
                  gap: '20px',
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '80px',
                    height: '80px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h4
                    style={{
                      margin: '0 0 5px 0',
                    }}
                  >
                    {item.title}
                  </h4>

                  <p
                    style={{
                      margin: '0 0 5px 0',
                      color: '#777',
                      fontSize: '14px',
                    }}
                  >
                    {item.category}
                  </p>

                  <p
                 style={{
                  margin: 0,
                  color: '#D98C00',
                  fontWeight: 'bold',
                   }}
                  >
                   {item.quantity} x {item.price} TL = {(Number(item.price) * item.quantity).toFixed(2)} TL
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        -1
                      )
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        1
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                  style={{
                    color: 'red',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                >
                  Sil
                </button>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '20px',
              textAlign: 'right',
              padding: '20px',
              background: 'white',
              borderRadius: '12px',
            }}
          >
            <h3>
              Toplam:{' '}
              <span
                style={{
                  color: '#D98C00',
                }}
              >
                {totalPrice.toFixed(2)} TL
              </span>
            </h3>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;