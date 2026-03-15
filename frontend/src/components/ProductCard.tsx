import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock > 0) {
      addToCart(product, 1);
      toast.success(`${product.name} added to cart!`);
    } else {
      toast.error('Product is out of stock');
    }
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
        {product.stock === 0 && <div className="out-of-stock-badge">Out of Stock</div>}
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description.substring(0, 80)}...</p>

        <div className="product-meta">
          <div className="product-rating">
            <FaStar color="#f39c12" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="reviews">({product.numReviews})</span>
          </div>
          <div className="product-servings">{product.servings} servings</div>
        </div>

        <div className="product-footer">
          <div className="product-price">${product.price.toFixed(2)}</div>
          <button
            onClick={handleAddToCart}
            className="btn btn-primary btn-add-cart"
            disabled={product.stock === 0}
          >
            <FaShoppingCart /> Add
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
