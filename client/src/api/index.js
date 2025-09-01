const mockProducts = [
    { id: 'tee-classic', name: 'Classic Tee', price: 2000, image: 'https://images.unsplash.com/photo-1520975940209-98d3a2b72d05?q=80&w=1200&auto=format&fit=crop', colors:['Black','White','Navy'], sizes:['S','M','L','XL'], description: 'Soft, durable cotton tee for everyday wear.' },
    { id: 'tee-vintage', name: 'Vintage Wash', price: 2800, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop', colors:['Faded Black','Washed Gray'], sizes:['S','M','L'], description: 'Vintage look with modern comfort.' },
    { id: 'tee-graphic', name: 'Graphic Print', price: 3200, image: 'https://images.unsplash.com/photo-1548883354-7622d3f7ad21?q=80&w=1200&auto=format&fit=crop', colors:['White'], sizes:['M','L','XL'], description: 'Statement graphic designed in-house.' },
]
const sleep = (ms)=>new Promise(r=>setTimeout(r,ms))
export const api = {
    async listProducts(){ await sleep(150); return mockProducts },
    async getProduct(id){ await sleep(120); return mockProducts.find(p=>p.id===id)??null },
    async signup({email,password}){ await sleep(200); if(!email||!password) throw new Error('Missing'); return {ok:true} },
    async login({email,password}){ await sleep(200); if(!email||!password) throw new Error('Missing'); return { token: btoa(JSON.stringify({ email, iat: Date.now() })), user:{ id: email, email } } },
    async checkout({items}){ await sleep(300); if(!items?.length) throw new Error('Cart is empty'); return { ok:true, orderId: Math.random().toString(36).slice(2) } },
}
