import { useContext } from "react";
import { CartContext } from "../context/Cartcontext";
import { Plus } from "lucide-react"
import { Minus } from "lucide-react"
import { Tally1 } from "lucide-react"
import NavBar from "../components/NavBar";

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);


    return (
        <>
            <NavBar />
            <div className="cart-main-container-wrapper">
                <h2 className="cart-heading">Your Cart</h2>

                {cartItems.length === 0 ? (
                    <p>Cart is empty</p>
                ) :
                    (<ul className="cart-items">
                        {cartItems.map((item) => (

                            <li className="cart-items-list" key={item.id}>

                                <div className="cart-item-list-wrapper">
                                    <img src={item.image} alt={item.name} width="200" />
                                    <div className="cart-item-details">
                                        <p>{item.name}</p>
                                        <p>Qty: {item.quantity}</p>

                                        <div className="cart-item-btn">
                                            <div className="cart-btn">
                                                <button className='btn' onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={16} /></button>
                                                <p>{item.quantity}</p>
                                                <button className='btn' onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                                            </div>
                                            <div className="line-separator">
                                                <Tally1 size={16} color="gray" />
                                            </div>
                                            <button className="remove-cart-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                                        </div>

                                    </div>
                                </div>

                                <div className="cart-item-price">${item.price}</div>
                                <div className="cart-item-price">${item.price * item.quantity}</div>
                            </li>
                        ))}
                    </ul>
                    )}
                <h3 className="cart-total"> Subtotal items: ${cartTotal} </h3>
            </div>
        </>
    );
};
export default Cart;