import React from 'react'
import { useAllProducts } from '../../hooks/useProductsHook'
import ProductCard from '../components/ProductCard';
import Filter from '../components/Filter';

const ProductPage = () => {
  let {data, isPending, error} = useAllProducts();

  if(isPending) return <h1>Loading products..</h1>;

  return (
    <div>
      <Filter />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.products.map((product) => {
          return <ProductCard key={product.id} product={product}/>
        })}
      </div>
    </div>
  )
}

export default ProductPage