import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import Navibar from "./Components/Navibar";
import Home from "./Home";
import About from "./About";
import Users from "./Users";

import { Routes, Route, BrowserRouter } from "react-router-dom";
import { Footer } from './Components/Footer';

function App() {
  return (
    <BrowserRouter>
      <Navibar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
    
  );
}

export default App;
