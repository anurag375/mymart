import React from 'react'
import { useAllProducts } from '../../hooks/useProductsHook'
import ProductCard from '../components/ProductCard';
import Filter from '../components/Filter';

const ProductPage = () => {
  let {data, isPending, error, search, setSearch} = useAllProducts();

  if(isPending) return <h1>Loading products..</h1>;

  return (
    <div>
      <Filter search={search} setSearch={setSearch} />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.products.map((product) => {
          return <ProductCard key={product.id} product={product}/>
        })}
      </div>
    </div>
  )
}

export default ProductPage