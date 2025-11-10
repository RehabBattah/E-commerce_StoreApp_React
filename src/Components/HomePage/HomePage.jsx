import React, { useMemo, useState } from 'react'
// import axios from 'axios';
import CardProduct from '../Common/CardProduct/CardProduct'
import { useApiHook } from "../CustomHook/Custom";

function HomePage() {
     
  const [searchQuery, setsearchquery] = useState("");

  const [counter, setCount] = useState(0);
  let {products,loading,error} = useApiHook("https://fakestoreapi.com/products") 

    const filteredProducts= useMemo(()=>{

      return products.filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    },[searchQuery,products])
  

  return (
    <div className="container mt-5 py-5">
      <div className="my-4">
        <label htmlFor="search" className='h4 mb-2 px-1 text-black-50'>Search</label>
        <input id='search'
          onChange={(e) => setsearchquery(e.target.value)}
          type="text"
          className="form-control form-control-lg   "
          placeholder="search products..." />
      </div>
      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
        </div>
      ) : error ? (
        <div className="alert alert-danger text-center">
          <h4>Error Loading Products</h4>
          <p>{error}</p>
          <button
            className="btn btn-primary mt-2"
            onClick={() => window.location.reload()}  >
            Try Again
          </button>
        </div>
      ) : filteredProducts.length == 0 ? (
        <div>
          <h2>no product matches</h2>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3  g-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="col">
              <CardProduct
                productimg={product.image}
                producttitle={product.title}
                rating={product.rating?.rate} 
                id={product.id}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


export default HomePage