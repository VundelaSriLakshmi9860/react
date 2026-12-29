
import ProductCard from './components/ProductCard'
import './App.css'

function App() {
  const products = [
    {
      id: 1,
      name: 'MacBook Air',
      price: 1299,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    },
    {
      id: 2,
      name: 'Wireless Headphones',
      price: 179,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },
    {
      id: 3,
      name: 'Smart Watch',
      price: 299,
      category: 'Wearables',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    },
    {
      id: 4,
      name: 'Coffee Mug',
      price: 89,
      category: 'Home',
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500'
    }
  ]

  return (
    <div className="app">
      <h1>Our Products</h1>
      <p>One ProductCard component, four different products passed through props.</p>

      <div className="product-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
          />
        ))}
      </div>
    </div>
  )
}

export default App
