"use client";

import { useState } from "react";

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [msg,setMsg]=useState("");

  async function login(){
    const res = await fetch("/api/auth/login",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,password})
    });

    const data = await res.json();
    setMsg(data.token ? "LOGIN SUCCESS" : "FAILED");
  }

  return (
    <div style={{padding:40}}>
      <h1>LOGIN</h1>

      <input placeholder="email" onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="password" type="password" onChange={e=>setPassword(e.target.value)} /><br/>

      <button onClick={login}>Login</button>
      <p>{msg}</p>
    </div>
  );
}