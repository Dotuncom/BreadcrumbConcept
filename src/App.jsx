import React, { useEffect, useState } from 'react'
import { BrowserRouter,Route,Routes, Link } from 'react-router-dom'
import Breadcrumb from './components/Breadcrumb'
import ProductListing from './pages/ProductListing'
import ProductDetails from './pages/ProductDetails'
import Home from './pages/Home'
import ProductCategory from './pages/ProductCategory'

const App = () => {
  
  return (
    <BrowserRouter>
    <div>
     <Breadcrumb/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/products' element={<ProductListing/>}/>
        <Route path='/products/:productId' element={<ProductDetails/>}/>
        <Route path='/category/:categoryName' element={<ProductCategory/>}/>
        
      </Routes>
      {/* breadcrum */}
    </div>
    </BrowserRouter>

    
  )
}

export default App