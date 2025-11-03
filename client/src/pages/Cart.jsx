import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

export default function Cart(){
    const { items, subtotal, remove, clear } = useCart()
    const navigate = useNavigate()
    const entries = Object.values(items)
    if(entries.length===0) return <div className="card">Your cart is empty. <Link to="/products">Browse products</Link>.</div>
        return (
            <div style={{display:'grid',gap:16,gridTemplateColumns:'2fr 1fr'}}>
            <div className="grid" style={{display:'grid',gap:12}}>
            {entries.map(({key,product,qty,size,color})=> (
                <div className="card" key={key} style={{display:'flex',gap:12,alignItems:'center'}}>
                <img alt="" src={product.image} style={{width:96,height:96,objectFit:'cover',borderRadius:12}}/>
                <div style={{flex:1}}>
                <b>{product.name}</b>
                <div style={{color:'#4b5563',fontSize:14}}>{size} • {color}</div>
                <div style={{fontSize:14}}>Qty: {qty}</div>
                </div>
                <div style={{textAlign:'right'}}>
                <b>${((product.price*qty)/100).toFixed(2)}</b>
                <div><button className="btn ghost" onClick={()=>remove(key)}>Remove</button></div>
                </div>
                </div>
            ))}
            <button className="btn ghost" onClick={clear}>Clear cart</button>
            </div>
            <div className="card" style={{display:'grid',gap:8,height:'fit-content'}}>
            <div style={{display:'flex',justifyContent:'space-between'}}><span>Subtotal</span><b>${(subtotal/100).toFixed(2)}</b></div>
            <small style={{color:'#6b7280'}}>Taxes and shipping at checkout.</small>
            <button className="btn" onClick={()=>navigate('/checkout')}>Proceed to checkout</button>
            </div>
            </div>
        )
}
