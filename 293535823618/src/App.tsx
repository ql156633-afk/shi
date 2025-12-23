import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import History from "@/pages/History";
import Tourism from "@/pages/Tourism";
import KnowledgeGraph from "@/pages/KnowledgeGraph";
import AIAssistant from "@/pages/AIAssistant";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/history" element={<History />} />
        <Route path="/tourism" element={<Tourism />} />
        <Route path="/knowledge" element={<KnowledgeGraph />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
      </Routes>
    </AuthContext.Provider>
  );
}
