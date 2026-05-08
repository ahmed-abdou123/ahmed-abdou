import { useEffect, useState } from 'react';
import { fetchCart, updateCartItem, removeCartItem } from '../api';
import CartItem from '../components/CartItem';

function Cart({ user }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCart = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchCart();
      setItems(data);
    } catch (err) {
      setError(err.message || 'Unable to load cart');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleQuantityChange = async (productId, quantity) => {
    try {
      await updateCartItem(productId, quantity);
      await loadCart();
    } catch (err) {
      alert(err.message || 'Unable to update quantity');
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeCartItem(productId);
      await loadCart();
    } catch (err) {
      alert(err.message || 'Unable to remove item');
    }
  };

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <section>
      <div className="page-top">
        <div>
          <h1>Your Cart</h1>
          <p>{user.name}, review the items you plan to purchase.</p>
        </div>
      </div>

      {loading && <p>Loading your cart...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <div>
          {items.length === 0 ? (
            <p>Your cart is empty. Add products from the shop.</p>
          ) : (
            <>
              <div className="cart-list">
                {items.map((item) => (
                  <CartItem
                    key={item.product._id}
                    item={item}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemove}
                  />
                ))}
              </div>
              <div className="cart-summary">
                <h2>Order summary</h2>
                <p>Total items: {items.length}</p>
                <p>Order total: ${total.toFixed(2)}</p>
                <button type="button" className="primary-btn" disabled>
                  Checkout later
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}

export default Cart;
