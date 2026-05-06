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