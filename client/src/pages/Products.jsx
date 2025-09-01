import React from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
export default function Products(){
    const [items,setItems]=React.useState(null)
    React.useEffect(()=>{ api.listProducts().then(setItems) },[])
    if(!items) return <p>Loading…</p>
        return (
            <div className="grid" style={{display:'grid',gap:16,gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))'}}>
            {items.map(p=> (
                <div className="card" key={p.id}>
                <img alt={p.name} className="" style={{width:'100%',height:180,objectFit:'cover',borderRadius:12}} src={p.image}/>
                <h3>{p.name}</h3>
                <p style={{color:'#4b5563'}}>{p.description}</p>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <b>${(p.price/100).toFixed(2)}</b>
                <Link className="btn" to={`/products/${p.id}`}>View</Link>
                </div>
                </div>
            ))}
            </div>
        )
}
