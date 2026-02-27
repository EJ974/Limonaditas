export default function CartSidebar({
  cart,
  updateQuantity,
  clearCart,
  isOpen,
  closeCart,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const sendWhatsApp = () => {
    if (cart.length === 0) return;

    let message = "Hola! Quiero hacer el siguiente pedido:%0A";

    cart.forEach((item) => {
      message += `- ${item.name} x${item.quantity} - $${item.price * item.quantity}%0A`;
    });

    message += `%0ATotal: $${total}`;

    window.open(
      `https://wa.me/5493794123456?text=${message}`,
      "_blank"
    );
  };

  return (
    <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
      <h2>Tu Pedido</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <h4>{item.name}</h4>
          <p>${item.price}</p>

          <div>
            <button onClick={() => updateQuantity(item.id, -1)}>
              −
            </button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, 1)}>
              +
            </button>
          </div>

          <p>${item.price * item.quantity}</p>
        </div>
      ))}

      <div className="cart-total">Total: ${total}</div>

      <button onClick={sendWhatsApp} className="whatsapp-btn">
        Enviar por WhatsApp
      </button>

      <button onClick={clearCart}>Vaciar</button>
      <button onClick={closeCart}>Cerrar</button>
    </div>
  );
}