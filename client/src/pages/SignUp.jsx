import React from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
export default function Signup(){
    const [email,setEmail]=React.useState('')
    const [password,setPassword]=React.useState('')
    const [ok,setOk]=React.useState(false)
    const [error,setError]=React.useState('')
    const navigate=useNavigate()
    const submit = async (e)=>{
        e.preventDefault(); setError('')
        try{ const res=await api.signup({email,password}); if(res.ok){ setOk(true); setTimeout(()=>navigate('/login'),600) } }
        catch(err){ setError(err.message) }
    }
    return (
        <div className="card" style={{maxWidth:420}}>
        <h2>Create account</h2>
        <form onSubmit={submit} style={{display:'grid',gap:10}}>
        <label>Email<input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
        <label>Password<input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6}/></label>
        {error && <p style={{color:'#dc2626'}}>{error}</p>}
        {ok && <p style={{color:'#15803d'}}>Account created! Redirecting…</p>}
        <button className="btn">Sign up</button>
        </form>
        </div>
    )
}
