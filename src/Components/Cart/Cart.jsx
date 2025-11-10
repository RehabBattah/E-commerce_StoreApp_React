import React  from 'react'
import { useSelector, useDispatch} from 'react-redux'
import { removeFromCart } from '../Reduxx/slices/cartSlice';

function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.cart);
  return (
    <section className='bg-light'>
    <div className='container my-5 py-5'>
    <h2 className='text-center mb-5 h1'>Cart</h2>
    {cart.length !== 0 ? (
      <div className="row justify-content-center gap-4">
        {cart.map((product, i) => (
          <div key={i} className="col-8 row align-items-center bg-white rounded-3">
            <div className="cartImg col-4 ">
              <img src={product.image} alt={product.title} className="w-100 p-4" />
            </div>
            <div className="cartDetails col-8">
              <h4>{product.title}</h4>
              <div className='d-flex justify-content-between mt-4'>
                <p className="price mt-2">{product.price}$</p>
              <button className='btn btn-danger' onClick={() => dispatch(removeFromCart(product.id))}>
                delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <p className='text-center fs-4'>Your cart is empty.</p>
    )}
  </div>
    </section>

);
}
export default Cart

