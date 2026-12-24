import React from 'react'
import { useAllProducts } from '../../hooks/useProductsHook'

const ProductPage = () => {
  let {data, isPending, error} = useAllProducts();

  if(isPending) return <h1>Loading products..</h1>;

  return (
    <div>
      product page..
    </div>
  )
}

export default ProductPage