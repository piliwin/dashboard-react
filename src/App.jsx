import { useState } from "react";
import { ThemeProvider } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { getTheme } from "./theme";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Favoritos from "./pages/Favoritos";
import Contacto from "./pages/contacto";
import Acerca from "./pages/Acerca";

export default function App() {
  const [mode, setMode] = useState("light");

  const toggleTheme = () => {
    setMode(mode === "light" ? "dark" : "light");
  };

  return (
    <ThemeProvider theme={getTheme(mode)}>
      <BrowserRouter>
        <DashboardLayout toggleTheme={toggleTheme} mode={mode}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/favoritos" element={<Favoritos />} />
            <Route path="/acerca" element={<Acerca />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
