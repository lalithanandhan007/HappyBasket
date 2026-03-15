import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaClock, FaTruck } from 'react-icons/fa';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Pre-Packed Grocery Kits<br />
              <span className="highlight">Delivered to Your Door</span>
            </h1>
            <p className="hero-subtitle">
              Fresh, healthy, and convenient meal kits for every occasion.
              Save time and enjoy delicious meals with HappyBasket.
            </p>
            <Link to="/products" className="btn btn-primary btn-large">
              Shop Now
            </Link>
          </div>
          <div className="hero-image">
            <div className="hero-image-placeholder">🥗🥙🍱</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose HappyBasket?</h2>
          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon">
                <FaLeaf size={40} color="#2ecc71" />
              </div>
              <h3>Fresh Ingredients</h3>
              <p>Carefully selected fresh produce and quality ingredients in every kit.</p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <FaClock size={40} color="#f39c12" />
              </div>
              <h3>Save Time</h3>
              <p>Pre-measured ingredients mean less prep time and no food waste.</p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <FaTruck size={40} color="#3498db" />
              </div>
              <h3>Fast Delivery</h3>
              <p>Get your grocery kits delivered fresh to your doorstep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <h2 className="section-title">Popular Categories</h2>
          <div className="categories-grid">
            <Link to="/products?category=breakfast" className="category-card card">
              <div className="category-emoji">🥞</div>
              <h3>Breakfast</h3>
              <p>Start your day right</p>
            </Link>

            <Link to="/products?category=lunch" className="category-card card">
              <div className="category-emoji">🥗</div>
              <h3>Lunch</h3>
              <p>Quick & nutritious</p>
            </Link>

            <Link to="/products?category=dinner" className="category-card card">
              <div className="category-emoji">🍝</div>
              <h3>Dinner</h3>
              <p>Delicious evenings</p>
            </Link>

            <Link to="/products?category=healthy" className="category-card card">
              <div className="category-emoji">🥑</div>
              <h3>Healthy</h3>
              <p>Wellness meals</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of happy customers enjoying fresh meal kits every day.</p>
            <Link to="/register" className="btn btn-primary btn-large">
              Create Your Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
