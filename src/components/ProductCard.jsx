
import './ProductCard.css'

function ProductCard({ name, price, category, image }) {
  return (
    <div className="product-card">
      <img
        src={image}
        alt={name}
        className="product-image"
      />

      <div className="product-details">
        <span className="category">{category}</span>

        <h3>{name}</h3>

        <h2>${price}</h2>

        <button>Add to Cart</button>
      </div>
    </div>
  )
}

export default ProductCard
