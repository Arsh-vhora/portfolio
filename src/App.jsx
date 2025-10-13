import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import MainLayout from "./components/MainLayout";
import Landing from "./components/Landing";
import About from "./pages/About";
import Project from "./components/Project";
import Service from "./pages/Service";
import Team from "./pages/Team";
import Carrer from "./pages/Carrer";
import Contact from "./pages/Contact";
import Home from "./components/Home"
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />}></Route>
          <Route path="/project" element={<Project />}></Route>
          <Route path="/services" element={<Service />}></Route>
          <Route path="/team" element={<Team />}></Route>
          <Route path="/carrer" element={<Carrer />}></Route>
          <Route path="/contact-us" element={<Contact />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
