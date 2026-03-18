import React, { useEffect, useState } from "react";
import API from "../api";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import "./../css/home.css";
import Navbar from "../components/Navbar";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState(500);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    API.get("/products")
      .then((r) => {
        setProducts(r.data);
        setFilteredProducts(r.data);
      })
      .catch(console.error);
  }, []);

  // Handle Search
  const handleSearch = (query) => {
    setSearchQuery(query);
    filterProducts(query, priceFilter);
  };

  // Handle Price Filter
  const handlePriceFilter = (price) => {
    setPriceFilter(price);
    filterProducts(searchQuery, price);
  };

  // Combined filter logic
  const filterProducts = (query, maxPrice) => {
    let filtered = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(query.toLowerCase()) ||
                           product.description?.toLowerCase().includes(query.toLowerCase());
      const matchesPrice = product.price <= maxPrice;
      return matchesSearch && matchesPrice;
    });
    setFilteredProducts(filtered);
  };

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-text">
          <div className="hero-badge">🍨 Fresh & Delicious</div>
          <h1>Welcome to IceHub Ice Cream Shop</h1>
          <p>Handcrafted flavors made fresh every day — indulge in the sweetness!</p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary">Explore Menu</a>
            <Link to="/cart" className="btn btn-secondary">View Cart</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <h2>Why Choose IceHub?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🌟</div>
            <h3>Premium Quality</h3>
            <p>Made with real ingredients, no artificial flavors or colors</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">❄️</div>
            <h3>Fresh & Cold</h3>
            <p>Churned fresh daily and kept at the perfect temperature</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Quick Delivery</h3>
            <p>Fast home delivery with insulated packaging</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Safe Payment</h3>
            <p>Secure payment options and 100% money-back guarantee</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-text">
          <h2>About IceHub</h2>
          <p>
            At IceHub, we believe every scoop tells a story. Our ice creams are made with real fruit, pure milk, and lots of love. Whether it's classic vanilla or our signature chocolate bliss, every flavor brings happiness to your day!
          </p>
          <p>
            Established in 2020, IceHub has become the go-to ice cream destination for families and ice cream lovers across the city.
          </p>
          <Link to="/profile" className="btn btn-outline">Learn More</Link>
        </div>
        <div className="about-img">
          <img
            src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=400&fit=crop"
            alt="Ice cream shop"
            loading="lazy"
          />
        </div>
      </section>

      {/* Featured Flavors */}
      <section className="featured">
        <h2>Our Featured Flavors</h2>
        <p className="featured-subtitle">Handpicked favorites from our collection</p>
        <div className="featured-row">
          {products.slice(0, 4).map((product) => (
            <div key={product._id} className="featured-card">
              <img src={product.image || 'https://via.placeholder.com/300x250?text=Ice+Cream'} alt={product.name} loading="lazy" />
              <h3>{product.name}</h3>
              <p className="featured-price">₹{product.price}</p>
              <Link to={'/product/'+product._id} className="featured-btn">View Product</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Best ice cream I've ever had! The flavors are so creamy and delicious."</p>
            <h4>- Priya S.</h4>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Fast delivery, amazing quality, and the customer service is excellent!"</p>
            <h4>- Raj K.</h4>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"My kids love IceHub! Fresh, healthy, and so many flavors to choose from."</p>
            <h4>- Anita M.</h4>
          </div>
        </div>
      </section>

      {/* Product Menu */}
      <section id="menu" className="menu-section">
        <h2>Our Complete Ice Cream Menu</h2>
        <p className="menu-subtitle">Browse our full selection of delicious flavors</p>
        
        {/* Search & Filter Controls */}
        <div className="search-filter-container">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search by flavor name..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-box">
            <label htmlFor="price-filter">Price: ₹{priceFilter}</label>
            <input
              id="price-filter"
              type="range"
              min="100"
              max="500"
              value={priceFilter}
              onChange={(e) => handlePriceFilter(parseInt(e.target.value))}
              className="price-slider"
            />
          </div>

          <div className="filter-results">
            <p>{filteredProducts.length} products found</p>
            {searchQuery && (
              <button 
                className="clear-filters"
                onClick={() => {
                  setSearchQuery("");
                  setPriceFilter(500);
                  setFilteredProducts(products);
                }}
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Products Grid */}
        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <p className="loading-text">🍨 No products found. Try adjusting your filters!</p>
          ) : (
            filteredProducts.map((p) => (
              <ProductCard key={p._id} p={p} />
            ))
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="newsletter-content">
          <h2>Get Special Offers & News</h2>
          <p>Subscribe to our newsletter for exclusive deals and new flavor updates!</p>
          <form onSubmit={handleNewsletterSignup} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
          {subscribed && <p className="success-message">✅ Thank you for subscribing!</p>}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>IceHub</h3>
            <p>Fresh, delicious ice cream delivered to your door. Premium quality, affordable prices.</p>
            <div className="social-links">
              <a href="#" className="social-icon">📘</a>
              <a href="#" className="social-icon">🐦</a>
              <a href="#" className="social-icon">📷</a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><a href="#menu">Menu</a></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>📞 +91 1234-567-890</p>
            <p>📧 hello@icehub.com</p>
            <p>📍 123 Ice Cream Lane, Sweet City</p>
          </div>
          <div className="footer-section">
            <h3>Hours</h3>
            <p>Mon - Sun: 10:00 AM - 10:00 PM</p>
            <p>Holiday Hours May Vary</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 IceHub Ice Cream Shop | All Rights Reserved | <Link to="/">Privacy Policy</Link></p>
        </div>
      </footer>
    </div>
  );
}
