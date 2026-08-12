import { useState } from "react";

import Header from "./components/Header.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Sidebar from "./components/Sidebar.jsx";

function App() {
  // Mobile sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Active dashboard module
  const [activeTab, setActiveTab] = useState("report-analyzer");

  // Toggle mobile sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={toggleSidebar}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Application Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <Header onToggle={toggleSidebar} />

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto">
          <Dashboard activeTab={activeTab} />
        </main>
      </div>
    </div>
  );
}

export default App;