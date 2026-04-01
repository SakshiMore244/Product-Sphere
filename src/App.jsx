import { Route, Routes } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Cart from './pages/Cart'
import { useContext } from 'react'
import { ThemeDataContext } from './context/Themecontext'
import Favourite from './pages/Favourite'
// import Footer from './components/Footer'
import SignUp from './pages/SignUp'
import Login from './pages/Login'



function App() {
    return (
        <>
            <Routes>
                <Route path='/' element={<SignUp />} />
                <Route path='/wishlist' element={<Favourite />} />
                <Route path='/cart' element={<Cart />} />
                <Route path='/home' element={<Home />} />
                <Route path='/login' element={<Login />} />
            </Routes>
        </>
    )
}

export default App