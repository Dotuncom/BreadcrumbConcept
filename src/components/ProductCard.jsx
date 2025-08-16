import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({productId,productImage,productTitle,productPrice,productCategory}) => {
  return (
    <div className='max-w-140 min-w-100  flex flex-col justify-center  items-center  shadow-xl rounded-2xl h-90'>
        <Link className='flex flex-col  w-70 text-center items-center justify-center' to={`/products/${productId}`}>
                <img src={productImage}  className='h-60 w-60 bg-cover bg-center' alt='product image' />
         <h2 className='font-bold '>{productTitle}</h2>
         <h2 className='text-2xl font-bold'>
          ${productCategory}

            ${productPrice}
         </h2>
        </Link>
    </div>
  )
}

export default ProductCard