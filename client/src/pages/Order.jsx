import React from 'react'
import { Link, useParams } from 'react-router-dom'
export default function Order(){
    const { orderId } = useParams()
    return (
        <div className="card">
        <h2>Order placed!</h2>
        <p>Your demo order ID is <code>{orderId}</code>. Replace checkout with a real provider later.</p>
        <Link className="btn" to="/products">Continue shopping</Link>
        </div>
    )
}
