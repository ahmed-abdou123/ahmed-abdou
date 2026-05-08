function ProductList({ products, onAdd }) {
  return (
    <section className="grid">
      {products.map((product) => (
        <article key={product._id} className="card">
          <img src={product.image} alt={product.name} />
          <div className="card-body">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p className="price">${product.price.toFixed(2)}</p>
            <div className="card-actions">
              <button type="button" onClick={() => onAdd(product._id)}>
                Add to cart
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default ProductList;
