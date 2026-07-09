import Navbar from "./components/Navbar";

import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

import Register from "./pages/Register";

import ForgotPassword from "./pages/ForgotPassword";

import Home from "./pages/Home";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

import About from "./pages/About";

import Services from "./pages/Services";

import Contact from "./pages/Contact";

import Explore from "./pages/Explore";

function App(){


return(

<Routes>


<Route 
path="/" 
element={<Login/>}
/>


<Route 
path="/register" 
element={<Register/>}
/>


<Route 
path="/forgot" 
element={<ForgotPassword/>}
/>

<Route

path="/home"

element={

<ProtectedRoute>

<>

<Navbar/>

<Home/>

</>

</ProtectedRoute>

}

/>



<Route

path="/about"

element={

<ProtectedRoute>

<>

<Navbar/>

<About/>

</>

</ProtectedRoute>

}

/>



<Route

path="/services"

element={

<ProtectedRoute>

<>

<Navbar/>

<Services/>

</>

</ProtectedRoute>

}

/>



<Route

path="/contact"

element={

<ProtectedRoute>

<>

<Navbar/>

<Contact/>

</>

</ProtectedRoute>

}

/>



<Route

path="/explore"

element={

<ProtectedRoute>

<Explore/>

</ProtectedRoute>

}

/>
</Routes>

)

}
export default App;