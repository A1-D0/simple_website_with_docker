import React from 'react'
import { Link } from 'react-router-dom'
export default function Home(){
    return (
        <div className="card" style={{display:'grid',gap:16,alignItems:'center',gridTemplateColumns:'1.2fr 1fr'}}>
        <div>
        <h1 style={{fontSize:36,margin:0}}>Find your next favorite tee.</h1>
        <p style={{color:'#4b5563'}}>Simple styles, premium fabric, printed locally.</p>
        <div style={{display:'flex',gap:8,marginTop:12}}>
        <Link to="/products" className="btn">Shop now</Link>
        <Link to="/login" className="btn ghost">Sign in</Link>
        </div>
        </div>
        <img alt="tee" style={{width:'100%',borderRadius:16}} src="https://images.unsplash.com/photo-1520975940209-98d3a2b72d05?q=80&w=1200&auto=format&fit=crop"/>
        </div>
    )
}
