import React, { useEffect, useState } from "react";
import axios from 'axios'
import ProductCard from "../components/ProductCard";
import NavBar from "../components/NavBar";


const Home = () => {

    return (
        <>
            <NavBar />
            <ProductCard />
        </>
    )
}

export default Home;