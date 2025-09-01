import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { api } from '../api'
export default function Checkout(){
    const { items, subtotal, clear } = useCart()
    const navigate = useNavigate()
    const [status,setStatus]=React.useState('idle')
    const entries = Object.values(items)
    const pay = async ()=>{
        try{ setStatus('processing'); const res=await api.checkout({items:entries}); if(res.ok){ setStatus('success'); clear(); setTimeout(()=>navigate(`/order/${res.orderId}`),500) } }
        catch{ setStatus('error') }
    }
    if(entries.length===0) return <div className="card">No items in cart.</div>
        return (
            <div className="card" style={{maxWidth:420,display:'grid',gap:8}}>
            <div style={{display:'flex',justifyContent:'space-between'}}><span>Items</span><span>{entries.length}</span></div>
            <div style={{display:'flex',justifyContent:'space-between',fontWeight:700}}><span>Subtotal</span><span>${(subtotal/100).toFixed(2)}</span></div>
            <button className="btn" onClick={pay} disabled={status==='processing'}>{status==='processing'?'Processing…':'Pay (demo)'}</button>
            {status==='success' && <small style={{color:'#15803d'}}>Payment simulated! Redirecting…</small>}
            {status==='error' && <small style={{color:'#dc2626'}}>Something went wrong. Try again.</small>}
            </div>
        )
}
