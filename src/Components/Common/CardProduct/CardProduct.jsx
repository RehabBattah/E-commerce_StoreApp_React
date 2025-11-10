import React from 'react'
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { CiHeart } from "react-icons/ci";
import { addFavourite } from '../../Reduxx/slices/favouriteSlice';

function CardProduct({ productimg, producttitle, rating, id }) {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const product = {
    id,
    image: productimg,
    title: producttitle,
    rating,
  };
  return (
   
    <div className="col">
    <div className="card  rounded-4 p-5 h-100 shadow border-0">
      <img src={productimg} className="card-img-top" alt="product" style={{ height: '250px', objectFit: 'contain' }} />
      <div className="card-body gap-2 d-flex flex-column align-items-center justify-content-around   ">
        <h5 className="card-title ">{producttitle ? producttitle.slice(0, 15) : 'title'}</h5>
        <p className="card-text text-muted mb-2">Rating: <strong>{rating}</strong></p>
        
          <button className=" btn-card mt-auto"
          onClick={() => navigate(`/ProductDetails/${id}`)}   >
          Show Details
        </button>
        
      </div>
      <button onClick={()=>dispatch(addFavourite(product))} className='fav fs-2 border-0 bg-transparent '>
            <CiHeart className="text-danger fw-bold"/>
        </button>
    </div>
  </div>
);
}

export default CardProduct;