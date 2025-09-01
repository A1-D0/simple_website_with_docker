import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
const CartContext = createContext(null)
export const useCart = ()=>useContext(CartContext)
function reducer(state, action){
    switch(action.type){
        case 'ADD':{ const { product, qty=1, size, color } = action; const key=`${product.id}-${size}-${color}`; const existing=state.items[key]; const nextQty=(existing?.qty??0)+qty; return { items:{...state.items, [key]:{key,product,qty:nextQty,size,color}} }
        }
        case 'REMOVE':{ const next={...state.items}; delete next[action.key]; return { items: next } }
        case 'CLEAR': return { items:{} }
        default: return state
    }
}
export function CartProvider({children}){
    const [state, dispatch] = useReducer(reducer, null, ()=>{ const s=localStorage.getItem('cart'); return s?JSON.parse(s):{items:{}} })
    useEffect(()=>{ localStorage.setItem('cart', JSON.stringify(state)) },[state])
    const subtotal = Object.values(state.items).reduce((sum,i)=>sum+i.product.price*i.qty,0)
    const value = useMemo(()=>({
        items: state.items,
        subtotal,
        add:(product,opts)=>dispatch({type:'ADD',product,...opts}),
        remove:(key)=>dispatch({type:'REMOVE',key}),
        clear:()=>dispatch({type:'CLEAR'})
    }),[state,subtotal])
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
