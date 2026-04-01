import React, { createContext, useState } from "react";
 
export const CartContext = createContext();
 
export const Cartcontext = ({ children }) => {
 
    const [cartItems, setCartItems] = useState([]);
    const [wishListItems, setwishListItems] = useState([]);
 
    const addtoWishList = (product) => {
        setwishListItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                        item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };
 
    const removeFromWishList = (id) => {
        setwishListItems((prev) => prev.filter((item) => item.id !== id));
    };
    const updateWishList = (id, qty) => {
        if(qty>0){
            setwishListItems((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, quantity: qty } : item
                )
            );
        }
    };
 
    const addToCart = (product) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                        item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };
 
    const removeFromCart = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };
    const updateQuantity = (id, qty) => {
        if(qty>0){
            setCartItems((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, quantity: qty } : item
                )
            );
        }
    };
    const cartTotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,0
    );
    return (
        <CartContext.Provider
        value={{ cartItems, addToCart, removeFromCart, updateQuantity, cartTotal, wishListItems, addtoWishList, removeFromWishList, updateWishList }}
        >
            {children}
        </CartContext.Provider>
    );
};