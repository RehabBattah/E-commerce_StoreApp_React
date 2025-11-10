import React, { useContext } from "react";
import { Route, Routes , useNavigate } from 'react-router-dom';
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import Navbar from "./Components/Navbar/Navbar";
import HomePage from "./Components/HomePage/HomePage";
import About from './Components/About/About';
import ProductDetails from "./Components/Detials/ProductDetails";
import NotFound from './Components/NotFound/NotFound';
import PrivateRoutes from '../PrivateRoutes';
import LogHook from './Components/Form/LogHook';
import Cart from './Components/Cart/Cart';
import Favourite from "./Components/Favourite/Favourite";


function App() {

  return (
<>
          
          <Navbar />
          <Routes>
            <Route path="/login" element={<LogHook />} />
            <Route element={<PrivateRoutes />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<About />} />
              <Route path="/productDetails/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/favourite" element={<Favourite />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
    </>
  );
}

export default App;