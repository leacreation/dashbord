import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/home";
import AddProduct from "./components/addproduct";
import ProductManager from "./components/productManagement";
import Statistics from "./components/dashboard"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Page de connexion */}
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home/>}/>
        <Route path="/addproduct" element={<AddProduct/>}/>
        <Route path="/manager" element={<ProductManager/>}/>
        <Route path="stat" element={<Statistics/>}/>
      </Routes>

      {/* Notifications */}
      <ToastContainer position="top-center" />
    </Router>
  );
};

export default App;
