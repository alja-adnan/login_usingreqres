import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./login";
import Dashboard from "./dashboard";

function App() {

  return (
     <div>
       <BrowserRouter>
       <Routes>
       <Route path='/'  element={<Login/>}></Route>
       <Route path="/dashboard" element={<Dashboard/>}></Route>
  
    </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
