import React, {useState} from 'react'
import axios from 'axios'
export default function Contact(){
  const [form,setForm] = useState({name:'',email:'',message:''})
  const [status,setStatus] = useState('')
  async function submit(e){
    e.preventDefault()
    setStatus('sending')
    try{
      await axios.post('http://localhost:5000/api/contact', form)
      setStatus('sent')
      setForm({name:'',email:'',message:''})
    }catch(err){
      setStatus('error')
    }
  }
  return (
    <section id="contact" className="contact">
      <h2>Contact</h2>
      <form className="contact-form" onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} type="email" required />
        <textarea placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required />
        <button type="submit">Send</button>
        <div className="status">{status}</div>
      </form>
    </section>
  )
}





