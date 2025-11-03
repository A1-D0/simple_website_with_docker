import React from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'

export default function Products() {
  const [items, setItems] = React.useState([])
  const [error, setError] = React.useState('')

  React.useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        // If your api.listProducts still returns the whole object, destructure:
        const data = await api.listProducts({ page: 1, limit: 12 })
        const arr = Array.isArray(data?.items) ? data.items : (
          Array.isArray(data) ? data : []
        )
        if (mounted) setItems(arr)
      } catch (e) {
        console.error(e)
        if (mounted) setError('Failed to load products')
      }
    })()
    return () => { mounted = false }
  }, [])

  if (error) return <p style={{ color: '#dc2626' }}>{error}</p>
  if (!items.length) return <p>Loading…</p>

  return (
    <div className="grid" style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))' }}>
      {items.map(p => {
        const img = p.imageUrl || p.image || '/placeholder.jpg'
        const price = typeof p.priceCents === 'number' ? p.priceCents : p.price
        return (
          <div className="card" key={p.id}>
            <img
              alt={p.name}
              style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 12 }}
              src={img}
              referrerPolicy="no-referrer"   // helps with Unsplash blocking in Firefox
            />
            <h3>{p.name}</h3>
            <p style={{ color: '#4b5563' }}>{p.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <b>${((price ?? 0) / 100).toFixed(2)}</b>
              <Link className="btn" to={`/products/${p.id}`}>View</Link>
            </div>
          </div>
        )
      })}
    </div>
  )
}

