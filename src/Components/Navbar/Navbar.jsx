import React from "react";
import { Link, useNavigate } from "react-router-dom";
import NavTab from "../Common/NavTab/NavTab";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from '../Reduxx/slices/authSlice'
import { CiHeart } from "react-icons/ci";

function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const cart = useSelector(state => state.cart.cart);
  const favouriteItems = useSelector(state => state.favourite.FavouriteItems);

  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar py-3 ">
      <div className="container">
        <a className="navbar-brand fw-bold fs-4" href="#">
          Fresh Cart
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation" >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-3">
            <NavTab title={"Home"} navLInk={"/"} />
            <NavTab title={"About"} navLInk={"/about"} />
          </ul>
        </div>

        <div className="d-flex align-items-center ">
          {user ?
            (
              <>
                <Link to="/cart" className=" cart-icon position-relative text-black fs-4 me-3">
                  <FaShoppingCart />
                  {cart.length !== 0 && (
                  <span className="cart-count position-absolute badge rounded-circle bg-danger" >
                    {cart.length}
                  </span>
                )}
                </Link>
                <Link to="/favourite" className=" position-relative px-4 py-2 text-white me-2">
                  <CiHeart className="text-black  fw-bold fs-2" />
                  {favouriteItems.length !== 0 && (
                  <span className="fav-count  position-absolute badge rounded-circle bg-danger" >
                    {favouriteItems.length}
                  </span>
                )}
                </Link>
                <Link to="/login" onClick={() => dispatch(logout())} className="btn btn-primary px-4 py-2 text-white me-2  ">
                  Logout
                </Link>
              </>
            )
            :
            (
              <Link to="/login" className=" btn btn-primary px-4 py-2 text-white me-2">
                  Login
                </Link>
            )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
