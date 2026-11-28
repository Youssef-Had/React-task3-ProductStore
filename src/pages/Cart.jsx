
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
  } = useContext(CartContext);

  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div>
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="cart-container">
          {cart.map((product) => (
            <div className="cart-item" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div>
                <h3>{product.name}</h3>
                <p>${product.price}</p>

                <button onClick={() => decreaseQuantity(product.id)}>
                  -
                </button>

                <span> {product.quantity} </span>

                <button onClick={() => increaseQuantity(product.id)}>
                  +
                </button>

                <br />

                <button onClick={() => removeFromCart(product.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2>Total: ${total}</h2>
        </div>
      )}
    </div>
  );
}

export default Cart;
