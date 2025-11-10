import axios from 'axios'
import React, {  useEffect, useState } from 'react'
import { useParams } from "react-router-dom";
import './ProductDetail.css';
import { useDispatch } from 'react-redux';
import { addToCart } from "../Reduxx/slices/cartSlice";

function ProductDetails() {
  let { id } = useParams();
  let [product, setProduct] = useState();
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchProduct() {
      let response = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );
      setProduct(response.data);
    }
    fetchProduct();
  }, [id])

  return (
    <>
      <div className="container mt-5">
        {product ? (
          <div className="row productDetails gap-2 justify-content-center">
            <div className="col-5 p-5  d-flex justify-content-center text-align-center ">
              <div className="productImg">
                <img src={product.image} className='w-100' alt="" />
              </div>
            </div>
            <div className="col-5 text-center shadow rounded-5 p-5 productInfo mt-3">
              <h3 className="title">{product.title}</h3>
              <p className="category mt-3">{product.category}</p>
              <p className="price mt-3">{product.price}$</p>
              <p className="description mt-3">{product.description}</p>
              <button className="btn-card mt-5" onClick={() => dispatch(addToCart(product))}>
                Add To Cart
              </button>

              
            </div>
          </div>
        ) : (
          <h1>not</h1>
        )}
      </div>
    </>
  );
}

export default ProductDetails