import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../components/login";
import Registration from "../components/registration";
import Dashboard from "../components/dashboard";
import HomePage from "../components/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />}>
          <Route path="login" element={<Login />} />
          <Route path="registration" element={<Registration />} />
        </Route>
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;