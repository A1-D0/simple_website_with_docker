import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, LogIn, LogOut, User, Shirt } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

export default function NavBar(){
    const { user, logout } = useAuth()
    const { items } = useCart()
    const count = Object.values(items).reduce((n,i)=>n+i.qty,0)
    return (
        <nav className="nav container">
        <Link to="/" className="" style={{display:'flex',gap:8,alignItems:'center'}}><Shirt size={18}/> <b>TeeShop</b></Link>
        <div style={{marginLeft:'auto',display:'flex',gap:8,alignItems:'center'}}>
        <Link to="/products">Products</Link>
        {user ? (
            <>
            <Link to="/account" style={{display:'inline-flex',gap:6,alignItems:'center'}}><User size={16}/>Account</Link>
            <button className="btn ghost" onClick={logout}><LogOut size={16}/> Sign out</button>
            </>
        ) : (
            <Link to="/login" style={{display:'inline-flex',gap:6,alignItems:'center'}}><LogIn size={16}/> Sign in</Link>
        )}
        <Link to="/cart" style={{position:'relative',display:'inline-flex',gap:6,alignItems:'center'}}>
        <ShoppingCart size={18}/>
        {count>0 && (<span style={{position:'absolute',top:-6,right:-6,fontSize:12,background:'#111',color:'#fff',borderRadius:999,padding:'2px 6px'}}>{count}</span>)}
        </Link>
        </div>
        </nav>
    )
}
