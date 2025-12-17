import React, { useState } from "react";
import axios from "axios";

export default function Home(){
  const [form, setForm] = useState({name:"", email:"", location:"", subject:"", message:""});

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const res = await axios.post("/api/complaints", form);
      alert("Complaint submitted");
      setForm({name:"", email:"", location:"", subject:"", message:""});
    }catch(err){
      console.error(err);
      alert("Failed to submit. See console.");
    }
  };

  return (
    <div>
      <h2>Submit Complaint</h2>
      <p className="muted">Fill details and submit — it will go to the office.</p>

      <form className="card space-y-3" onSubmit={handleSubmit} style={{maxWidth:720, marginTop:12}}>
        <div className="flex gap-2">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        </div>
        <input name="location" value={form.location} onChange={handleChange} placeholder="Location / Ward" />
        <input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" />
        <textarea name="message" value={form.message} onChange={handleChange} rows="5" placeholder="Describe your complaint..."></textarea>
        <div>
          <button type="submit">Submit Complaint</button>
        </div>
      </form>
    </div>
  );
}
