import React, { useEffect, useState, useContext } from "react"
import axios from "axios"
import { CartContext } from "../context/Cartcontext"
import { ChevronLeft } from 'lucide-react'
import { ChevronRight } from 'lucide-react'
import { Search } from "lucide-react";
import { Share2 } from "lucide-react"
import { Heart } from "lucide-react"
 
 
const ProductCard = () => {
    const [products, setProducts] = useState([]);
    const [index, setIndex] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const { addToCart } = useContext(CartContext);
    const { addtoWishList } = useContext(CartContext);
    const getData = async () => {
        const response = await axios.get(
            `https://picsum.photos/v2/list?page=${index}&limit=10`
        );
 
        // const productsWithStock = response.data.map((item) => ({
        //     ...item,
        //     stock: Math.floor(Math.random() * 5) // 0–4 stock
        // }));
 
        setProducts(response.data);
        console.log(products)
    };
    useEffect(() => {
        getData();
    }, [index]);
    const filteredProducts = products.filter((elem) =>
        elem.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <div className="main-page-container">
 
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search by Product Name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ padding: "8px", marginBottom: "20px" }}
                />
                <button type="submit">
                    <Search className="search-btn" size={18} color="#008ECC" />
                </button>
            </div>
 
            <div className="product-card-wrapper">
                {products.length === 0 ? (
                    <div className="Loading-txt">Loading...</div>
                ) : filteredProducts.length === 0 ? (
                    <p >No Products found</p>
                ) : (
                    filteredProducts.map((elem) => (
                        <div className="product-card-container" key={elem.id}>
                            <div className="overlay">
                                {elem.id === '0' ? (
                                    <button className="out-of-stock-btn" disabled>Out of Stock</button>
 
                                ) : (<button
                                    className="add-to-cart-btn"
                                    onClick={() =>
                                        addToCart({
                                            id: elem.id,
                                            name: elem.author,
                                            image: elem.download_url,
                                            price: 200,
                                        })
                                    }
                                >
                                    Add to Cart
                                </button>)}
                                <div className="overlay-actions">
                                    <button className="overlay-btn"><Share2 size={16} color="#ffffff" strokeWidth={1} />Share</button>
                                    <button
                                        className="overlay-btn"
                                        onClick={() =>
                                            addtoWishList({
                                                id: elem.id,
                                                name: elem.author,
                                                image: elem.download_url,
                                                price: 200,
                                               
                                            })
                                        }><Heart size={16} color="#ffffff" strokeWidth={1} />
                                        Like
                                    </button>
                                </div>
                            </div>
                            <div className="product-card-image">
                                <img src={elem.download_url} className="product-img" alt={elem.author} />
                            </div>
                            <div className="product-card-bottom-details">
                                <h2 className="product-brand">LG</h2>
                                <h2 className="product-name">{elem.author}</h2>
                                <div className="product-other-details">
                                    <div className="product-SKU">
                                        <p>SKU</p>
                                        <p>SKU-01002</p>
                                    </div>
                                    <div className="product-stock">
                                        <p>Stock</p>
                                        {elem.id>0 ? (
                                            <p>{elem.id}</p>) : (
                                                <p>-</p>
                                            )
                                        }
                                    </div>
                                    <div className="product-price">
                                        <p>Price</p>
                                        <p>$200</p>
                                    </div>
                                </div>
 
 
 
                            </div>
                        </div>
                    ))
                )}
            </div>
            <div className="pagination">
                <button
                    onClick={() => {
                        if (index > 1) {
                            setIndex(index - 1);
                            setProducts([]);
                        }
                    }}
                    className="previous-btn"
                >
                    <ChevronLeft />
                </button>
                <h1 className="page-index">Page {index}</h1>
                <button
                    onClick={() => {
                        setIndex(index + 1);
                        setProducts([]);
                    }}
                    className="next-btn"
                >
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
};
export default ProductCard;