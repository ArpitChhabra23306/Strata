import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APITester } from "./APITester";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import logo from "./logo.svg";
import reactLogo from "./react.svg";


export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
