import React from 'react';
import { createRoot } from 'react-dom/client';

function App(){
  return (
    <main style={{fontFamily:'sans-serif',padding:24}}>
      <h1>COMP3104 – DevOps</h1>
      <p>Student: <b>Shayan</b></p>
      <p>Student ID: <b>YOUR_ID_HERE</b></p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
