const Notification = ({ message }) => {
  if (!message) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '90px',
        right: '20px',
        backgroundColor: '#28a745',
        color: 'white',
        padding: '12px 18px',
        borderRadius: '10px',
        fontWeight: 'bold',
        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
        zIndex: 9999,
        animation: 'slideIn 0.3s ease'
      }}
    >
      ✅ {message}
    </div>
  );
};

export default Notification;