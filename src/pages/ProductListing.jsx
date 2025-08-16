import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

const ProductListing = () => {
    const [products,setProducts] = useState([])
    useEffect(()=>{
        const url ='https://dummyjson.com/products'

        const fetchProductHandler = async()=>{
            try {
            const response = await fetch(url)
            const data = await response.json()
            setProducts(data.products)
            } catch (error) {
                console.log(error)
            }
            
        }
        fetchProductHandler()
    },[])
  return (
    <div>
        <div className='grid  place-items-center grid-cols-1 md:grid-cols-3'>
                {
                    products.map((product)=>(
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

export default ProductListing