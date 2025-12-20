import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import "./App.css";

function App() {
  useEffect(() => {
    const scroll = ScrollReveal({
      reset: true,
      duration: 2600,
      distance: "60px",
    });

    scroll.reveal(".img-transform", {
      delay: 400,
      origin: "top",
    });

    scroll.reveal(".text-transform", {
      delay: 300,
      origin: "left",
    });
  }, []);

  return (
    <div className="min-h-[200vh] p-10 space-y-40">

    </div>
  );
}

export default App;
