import React, { createContext, useState } from "react";

export const CartContext = createContext();
function Context({ children }) {
        const [cart, setToCart] = useState([]);

        return (
            <CartContext.Provider value={{ cart, setToCart }}>
                {children}
            </CartContext.Provider>
        );
    }

export default Context