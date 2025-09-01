import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { api } from '../api'
const AuthContext = createContext(null)
export const useAuth = ()=>useContext(AuthContext)
function reducer(state, action){
    switch(action.type){
        case 'LOGIN': return { user: action.user, token: action.token }
        case 'LOGOUT': return { user:null, token:null }
        default: return state
    }
}
export function AuthProvider({children}){
    const [state, dispatch] = React.useReducer(reducer, null, ()=>{
        const s = localStorage.getItem('auth');
        return s? JSON.parse(s): { user:null, token:null }
    })
    useEffect(()=>{ localStorage.setItem('auth', JSON.stringify(state)) },[state])
    const login = async (email,password)=>{ const {token,user}=await api.login({email,password}); dispatch({type:'LOGIN',user,token}) }
    const logout = ()=>dispatch({type:'LOGOUT'})
    const value = useMemo(()=>({ ...state, login, logout }),[state])
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
