import { useEffect, useState } from 'react';
import ProductList from '../components/ProductList';
import { fetchProducts, addToCart } from '../api';

function Home({ user }) {
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchProducts(search)
      .then((data) => {
        setProducts(data);
        setError('');
      })
      .catch((err) => setError(err.message || 'Unable to load products'))
      .finally(() => setLoading(false));
  }, [search]);

  const handleAdd = async (productId) => {
    if (!user) {
      return alert('Please log in to add items to your cart.');
    }

    try {
      await addToCart(productId);
      alert('Product added to cart');
    } catch (err) {
      alert(err.message || 'Unable to add to cart');
    }
  };

  return (
    <section>
      <div className="page-top">
        <div>
          <h1>Amazon-style Marketplace</h1>
          <p>Search products, register, and add items to your cart.</p>
        </div>
        <div className="search-box">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products"
          />
        </div>
      </div>

      {loading && <p>Loading products...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <ProductList products={products} onAdd={handleAdd} />}
    </section>
  );
}

export default Home;
