import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'


const Home = () => {
    const[trendingProducts, setTrendingProducts] = useState([])
  
  useEffect(()=>{
    const url ='https://dummyjson.com/products'

    const fetchProductHandeler = async()=>{
      try {
        const response = await fetch(url)
        const data = await response.json()
        const sliceTrendingProduct = data.products.slice(0,6)
        setTrendingProducts(sliceTrendingProduct)
        console.log(sliceTrendingProduct)
      } catch (error) {
        console.log(error)
      }
    } 
    fetchProductHandeler()
  },[setTrendingProducts])

  return (
    <div className='max-w-7xl mx-auto'>
        <h1 className='font-bold text-4xl text-center'>Welcome to Wura store</h1>
        <span className='text-base font-bold'>
            Trending Products
        </span>
        <div className='grid  place-items-center grid-cols-1 md:grid-cols-3'>
                {
                    trendingProducts.map((product)=>(
                        <ProductCard
                        key={product.id}
                        productId={product.id}
                        productImage={product.thumbnail}
                        productTitle={product.title}
                        productPrice={product.price}
                        />
                    ))
                }
        </div>
    </div>
  )
}

export default Home