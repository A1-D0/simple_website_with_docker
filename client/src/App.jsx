import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Account from './pages/Account'
import Checkout from './pages/Checkout'
import Order from './pages/Order'
import { useAuth } from './contexts/AuthContext'


function Protected({ children }){
    const { user } = useAuth()
    const location = useLocation()
    if(!user) return <Navigate to="/login" replace state={{ from: location }} />
        return children
}


export default function App(){
    return (
        <div>
        <NavBar/>
        <div className="container">
        <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/products/:id" element={<ProductDetail/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/account" element={<Protected><Account/></Protected>}/>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/order/:orderId" element={<Order/>}/>
        <Route path="*" element={<Navigate to="/"/>}/>
        </Routes>
        </div>
        </div>
    )
}
