import React from 'react'
import { useAuth } from '../contexts/AuthContext'
export default function Account(){
    const { user } = useAuth()
    return (
        <div className="card"><p>Signed in as <b>{user?.email}</b></p></div>
    )
}
