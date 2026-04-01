import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from 'lucide-react'
import { SunMoon } from 'lucide-react'
import { Tally1 } from 'lucide-react'
import ThemeButton from "./ThemeButton";
import SearchBar from "../components/SearchBar";
import { useContext } from "react";
import { CartContext } from "../context/Cartcontext"
import { Heart } from "lucide-react"
import Logout from "../components/Logout";

const NavBar = () => {
    const { cartItems, wishListItems } = useContext(CartContext);

    const totalQuantity = cartItems.reduce((total, item) => {
        return total + item.quantity;
    }, 0);
    const totalWishListCount = wishListItems.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    return (

        <div className="Nav-links">


            <div className="right-section-nav">
                <Link to='/home'>Home</Link>
                <div className="line-separator">
                    <Tally1 size={24} color="#D9D9D9" />
                </div>
                <Link to='/wishlist'><Heart size={18} color="#008ECC" />
                    <span className="cart-item-number">{totalWishListCount}</span>
                </Link>
                <Link to='/cart'>
                    <ShoppingCart size={18} color="#008ECC" />
                    <span className="cart-item-number">{totalQuantity}</span>
                </Link>
                <ThemeButton />
                {/* <Link to='/'>Signup</Link>
            <Link to='/login'>LogIn</Link> */}
                <Logout />
            </div>
        </div>
    )
}

export default NavBar;