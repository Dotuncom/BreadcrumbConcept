import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const ProductDetails = () => {
const{productId} = useParams()   

const [product,setProduct] = useState()
    useEffect(()=>{
        const url =`https://dummyjson.com/products/${productId}`

        const fetchProductHandler = async()=>{
            try {
            const response = await fetch(url)
            const data = await response.json()
            setProduct(data)
            } catch (error) {
                console.log(error)
            }
            
        }
        fetchProductHandler()
    },[])
  return (
    <div>
        {product?(
             <div className='max-w-7xl mx-auto flex flex-col md:flex-row  gap-4'>
                <div className='shadow-lg w-100 h-100 flex-col items-center justify-center max-w-120 min-w-120'>
                 <img src={product.thumbnail} className='w-full object-contain  h-full' alt={product.title}/>
                    
                </div>
                <div className='p-8'>
                    <h3 className='font-bold text-3xl'>{product.title}</h3>
                    <h3 className='font-bold text-3xl'>{product.category}</h3>
                    <h1 className='text-2xl font-bold'>${product.price}</h1>
                   <p className='text-2xl'>
                    {product.description}
                    </p> 
                    
                </div>
           </div> ):(
            <p>loading...</p>
        )} 
    </div>
  )
}

export default ProductDetails