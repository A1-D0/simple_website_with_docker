import React from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../api'
import { useCart } from '../contexts/CartContext'
export default function ProductDetail(){
    const { id } = useParams()
    const [product,setProduct]=React.useState(null)
    const [size,setSize]=React.useState('')
    const [color,setColor]=React.useState('')
    const cart = useCart()
    React.useEffect(()=>{ api.getProduct(id).then(setProduct) },[id])
    if(!product) return <p>Loading…</p>
        const canAdd = size && color
    return (
        <div className="grid" style={{display:'grid',gap:24,gridTemplateColumns:'1fr 1fr'}}>
        <img alt={product.name} src={product.image} style={{width:'100%',borderRadius:16}}/>
        <div className="card" style={{display:'grid',gap:12}}>
        <h2>{product.name}</h2>
        <p style={{color:'#4b5563'}}>{product.description}</p>
        <div style={{fontSize:20,fontWeight:700}}>${(product.price/100).toFixed(2)}</div>
        <label>Size
        <select className="input" value={size} onChange={e=>setSize(e.target.value)}>
        <option value="">Select size</option>
        {product.sizes.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
        </label>
        <label>Color
        <select className="input" value={color} onChange={e=>setColor(e.target.value)}>
        <option value="">Select color</option>
        {product.colors.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        </label>
        <button className="btn" disabled={!canAdd} onClick={()=>cart.add(product,{qty:1,size,color})}>Add to cart</button>
        </div>
        </div>
    )
}
