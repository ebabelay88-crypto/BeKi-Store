import React from 'react'
import "./productsSection.css"

const ProductsSection = () => {
  return (
    <div className='header-section'>
      <div className="left-header">
        <p>Top Products</p>
      </div>

      <div className="right-header">
        <p className="active">Latest</p>
        <p>Best Seller</p>
        <p>Featured</p>
      </div>
    </div>
  )
}

export default ProductsSection
