
import { useEffect, useState } from 'react';
import {
  ShoppingCart, ShoppingBag, Search, X,
  Plus, Minus, Star, Truck, ShieldCheck,
  Cloud, CheckCircle, ArrowRight, Trash2
} from 'lucide-react';
import './App.css';

const API = '/cloudkart/api';

const money = value =>
  Number(value).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

export default function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  const loadProducts = async () => {
    try {
      const response = await fetch(`${API}/products`);
      if (!response.ok) throw new Error();
      setProducts(await response.json());
      setError('');
    } catch {
      setError('Unable to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const categories = [
    'All',
    ...new Set(products.map(p => p.category))
  ];

  const filtered = products.filter(p =>
    (category === 'All' || p.category === category) &&
    `${p.name} ${p.brand} ${p.category}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const count = cart.reduce((s, p) => s + p.quantity, 0);

  const total = cart.reduce(
    (s, p) => s + Number(p.price) * p.quantity, 0
  );

  function addToCart(product) {
    setCart(previous => {
      const existing = previous.find(
        p => p.product_id === product.product_id
      );

      if (existing) {
        return previous.map(p =>
          p.product_id === product.product_id
            ? {
                ...p,
                quantity: Math.min(
                  p.quantity + 1, product.stock, 10
                )
              }
            : p
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id, change) {
    setCart(previous =>
      previous.map(p =>
        p.product_id === id
          ? {
              ...p,
              quantity: Math.min(
                p.quantity + change, p.stock, 10
              )
            }
          : p
      ).filter(p => p.quantity > 0)
    );
  }

  async function placeOrder(event) {
    event.preventDefault();
    if (busy || !cart.length) return;

    setBusy(true);
    setError('');

    try {
      const response = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Demo Customer',
          email: 'demo@example.com',
          address: 'CloudKart Demo Address',
          items: cart.map(p => ({
            product_id: p.product_id,
            quantity: p.quantity
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Checkout failed');
      }

      setOrder(data);
      setCart([]);
      setCheckout(false);
      setCartOpen(false);
      loadProducts();

    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <header className="navbar">
        <div className="nav-inner">
          <a className="logo" href="/cloudkart/">
            <ShoppingBag size={30} />
            Cloud<span>Kart</span>
          </a>

          <div className="search">
            <Search size={20} />
            <input
              placeholder="Search electronics, brands and more..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <button className="cart-button"
            onClick={() => {
              setCartOpen(true);
              setCheckout(false);
            }}>
            <ShoppingCart size={22} />
            Cart <span className="cart-count">{count}</span>
          </button>
        </div>
      </header>

      <main className="container">

        <section className="hero">
          <div>
            <div className="eyebrow">
              PREMIUM ELECTRONICS • SMARTER SHOPPING
            </div>
            <h1>Upgrade your<br />digital lifestyle.</h1>
            <p>
              Discover top brands, incredible deals and
              technology designed for your everyday life.
            </p>
            <a href="#products" className="hero-button">
              Explore products <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-art">
            <ShoppingBag size={110} strokeWidth={1} />
            <span>TECH. STYLE. VALUE.</span>
          </div>
        </section>

        <section className="benefits">
          <div><Truck /> Fast delivery</div>
          <div><ShieldCheck /> Demo secure checkout</div>
          <div><Cloud /> AWS cloud powered</div>
        </section>

        <section id="products">
          <div className="section-heading">
            <div>
              <h2>Explore our products</h2>
              <p>{filtered.length} products available</p>
            </div>
          </div>

          <div className="categories">
            {categories.map(c => (
              <button key={c}
                className={category === c ? 'active' : ''}
                onClick={() => setCategory(c)}>
                {c === 'All' ? 'All Products' : c}
              </button>
            ))}
          </div>

          {loading && <p>Loading products...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && !filtered.length && (
            <p>No matching products found.</p>
          )}

          <div className="product-grid">
            {filtered.map(p => (
              <article className="product-card"
                key={p.product_id}>

                <div className="product-image">
                  {Number(p.discount_percentage) > 0 && (
                    <span className="discount">
                      {p.discount_percentage}% OFF
                    </span>
                  )}

                  <img
                    src={`${API}/products/${p.product_id}/image`}
                    alt={p.name}
                    loading="lazy"
                  />
                </div>

                <div className="product-info">
                  <span className="brand">{p.brand}</span>
                  <h3>{p.name}</h3>

                  <div className="rating">
                    <Star size={15} fill="#f59e0b" />
                    {p.rating}
                    <span>({p.review_count} reviews)</span>
                  </div>

                  <p className="description">{p.description}</p>

                  <div className="price">
                    <strong>{money(p.price)}</strong>
                    <del>{money(p.original_price)}</del>
                  </div>

                  <p className={p.stock > 0 ? 'stock' : 'error'}>
                    {p.stock > 0
                      ? `${p.stock} units available`
                      : 'Out of stock'}
                  </p>

                  <button className="primary"
                    disabled={p.stock <= 0}
                    onClick={() => addToCart(p)}>
                    <ShoppingCart size={17} />
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {cartOpen && (
        <div className="overlay"
          onClick={() => !busy && setCartOpen(false)}>

          <aside className="cart-panel"
            onClick={e => e.stopPropagation()}>

            <div className="panel-heading">
              <h2>{checkout ? 'Checkout' : 'Your Cart'}</h2>
              <button className="icon-button"
                disabled={busy}
                onClick={() => setCartOpen(false)}>
                <X />
              </button>
            </div>

            {!checkout ? (
              <>
                {!cart.length && (
                  <div className="empty-cart">
                    <ShoppingBag size={60} />
                    <h3>Your cart is empty</h3>
                    <p>Add products to get started.</p>
                  </div>
                )}

                {cart.map(p => (
                  <div className="cart-item" key={p.product_id}>
                    <img
                      src={`${API}/products/${p.product_id}/image`}
                      alt={p.name}
                    />

                    <div className="cart-details">
                      <h4>{p.name}</h4>
                      <strong>{money(p.price)}</strong>

                      <div className="quantity">
                        <button onClick={() =>
                          changeQuantity(p.product_id, -1)}>
                          <Minus size={15} />
                        </button>
                        {p.quantity}
                        <button onClick={() =>
                          changeQuantity(p.product_id, 1)}>
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    <button className="icon-button"
                      onClick={() => setCart(previous =>
                        previous.filter(item =>
                          item.product_id !== p.product_id
                        )
                      )}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}

                {cart.length > 0 && (
                  <div className="cart-summary">
                    <div className="total">
                      <span>Total</span>
                      <strong>{money(total)}</strong>
                    </div>

                    <button className="primary"
                      onClick={() => setCheckout(true)}>
                      Proceed to checkout
                      <ArrowRight size={18} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <form className="checkout" onSubmit={placeOrder}>
                <h3>Demo customer details</h3>
                <label>Full name</label>
                <input value="Demo Customer" readOnly />

                <label>Email address</label>
                <input value="demo@example.com" readOnly />

                <label>Delivery address</label>
                <textarea value="CloudKart Demo Address" readOnly />

                <div className="demo-note">
                  Training demonstration only.
                  No real payment or personal information required.
                </div>

                <div className="total">
                  <span>Order total</span>
                  <strong>{money(total)}</strong>
                </div>

                {error && <p className="error">{error}</p>}

                <button className="primary" disabled={busy}>
                  {busy ? 'Placing order...' : 'Place demo order'}
                </button>

                <button type="button" className="secondary"
                  disabled={busy}
                  onClick={() => setCheckout(false)}>
                  Back to cart
                </button>
              </form>
            )}
          </aside>
        </div>
      )}

      {order && (
        <div className="overlay">
          <div className="success-modal">
            <CheckCircle size={65} color="#16a34a" />
            <h2>Order placed successfully!</h2>
            <p>Thank you for shopping with CloudKart.</p>
            <h3>Order #{order.order_id}</h3>
            <strong>{money(order.total_amount)}</strong>
            <p>
              {order.receipt_uploaded
                ? 'Order receipt saved to Amazon S3.'
                : 'Order saved. Receipt upload failed.'}
            </p>
            <button className="primary"
              onClick={() => setOrder(null)}>
              Continue shopping
            </button>
          </div>
        </div>
      )}

      <footer>
        <h3>CloudKart</h3>
        <p>Powered by React, Node.js, MySQL and AWS</p>
        <p>Educational cloud deployment project • Demo store</p>
      </footer>
    </>
  );
}
