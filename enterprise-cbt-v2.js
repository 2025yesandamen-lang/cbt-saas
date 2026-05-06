const fs = require("fs");
const path = require("path");

function write(file, content) {
  const full = path.join(__dirname, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trim());
}

// ===============================
// 1. DATABASE LAYER (SUPABASE READY)
// ===============================

write(".env.local", `
DATABASE_URL="postgresql://user:password@localhost:5432/cbt"
JWT_SECRET="super-secret-key"
`);

// ===============================
// 2. DATABASE CLIENT (PRISMA STYLE)
// ===============================

write("lib/db.js", `
export const db = {
  users: [],
  schools: [],
  exams: [],
  questions: [],
  results: []
};
`);

// ===============================
// 3. AUTH (JWT LOGIN SYSTEM)
// ===============================

write("app/api/auth/login/route.js", `
import jwt from "jsonwebtoken";

export async function POST(req) {
  const { email, password } = await req.json();

  // MOCK USERS (replace with DB later)
  const users = [
    { email: "admin@cbt.com", password: "1234", role: "admin", schoolId: "1" },
    { email: "student@cbt.com", password: "1234", role: "student", schoolId: "1" }
  ];

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return Response.json({ error: "Invalid login" }, { status: 401 });
  }

  const token = jwt.sign(
    { email: user.email, role: user.role, schoolId: user.schoolId },
    process.env.JWT_SECRET
  );

  return Response.json({ token, role: user.role });
}
`);

// ===============================
// 4. MULTI-TENANT MIDDLEWARE
// ===============================

write("lib/tenant.js", `
export function getSchoolContext(req) {
  const schoolId = req.headers.get("x-school-id") || "default";
  return { schoolId };
}
`);

// ===============================
// 5. HOME PAGE
// ===============================

write("app/page.tsx", `
export default function Home(){
  return (
    <main style={{padding:40}}>
      <h1>ENTERPRISE CBT SAAS</h1>

      <a href="/login">Login</a><br/>
      <a href="/student">Student</a><br/>
      <a href="/admin">Admin</a><br/>
      <a href="/exam">Exam</a>
    </main>
  );
}
`);

// ===============================
// 6. LOGIN PAGE
// ===============================

write("app/login/page.tsx", `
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
`);

// ===============================
// 7. EXAM ENGINE
// ===============================

write("app/exam/page.tsx", `
"use client";

import { useEffect, useState } from "react";

const QUESTIONS = [
  { q:"2+2?", options:["1","2","3","4"], answer:3 },
  { q:"Capital of Nigeria?", options:["Lagos","Abuja","Kano","Ibadan"], answer:1 }
];

export default function Exam(){
  const [i,setI]=useState(0);
  const [sel,setSel]=useState(null);
  const [score,setScore]=useState(0);
  const [done,setDone]=useState(false);
  const [t,setT]=useState(60);

  useEffect(()=>{
    if(done) return;

    const timer=setInterval(()=>{
      setT(v=>{
        if(v<=1){ setDone(true); return 0; }
        return v-1;
      });
    },1000);

    return ()=>clearInterval(timer);
  },[done]);

  const q=QUESTIONS[i];

  function next(){
    if(sel===q.answer) setScore(s=>s+1);

    setSel(null);

    if(i<QUESTIONS.length-1){
      setI(i+1);
    } else {
      setDone(true);
    }
  }

  if(done){
    return (
      <div style={{padding:40}}>
        <h1>RESULT</h1>
        <h2>{score}/{QUESTIONS.length}</h2>
      </div>
    );
  }

  return (
    <div style={{padding:40}}>
      <h1>EXAM ENGINE</h1>
      <p>Time: {t}</p>

      <h2>{q.q}</h2>

      {q.options.map((o,idx)=>(
        <div key={idx}>
          <input type="radio"
            checked={sel===idx}
            onChange={()=>setSel(idx)} />
          {o}
        </div>
      ))}

      <button onClick={next} disabled={sel===null}>
        Next
      </button>
    </div>
  );
}
`);

// ===============================
// 8. ANTI-CHEAT LAYER (BASIC)
// ===============================

write("lib/antiCheat.js", `
export function detectTabSwitch(callback){
  if (typeof window !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        callback("TAB_SWITCH_DETECTED");
      }
    });
  }
}
`);

// ===============================
// DONE
// ===============================

console.log("ENTERPRISE CBT SAAS GENERATED SUCCESSFULLY");