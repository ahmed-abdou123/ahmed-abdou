function CartItem({ item, onQuantityChange, onRemove }) {
  const { product, quantity } = item;

  return (
    <article className="cart-item">
      <img src={product.image} alt={product.name} />
      <div className="cart-item-details">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <div className="cart-item-actions">
          <label>
            Qty
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => onQuantityChange(product._id, Number(e.target.value))}
            />
          </label>
          <button type="button" onClick={() => onRemove(product._id)}>
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}

export default CartItem;
