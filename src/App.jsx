import './App.css'

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsGrid from "./components/StatsGrid";
import AnalyticsChart from "./components/AnalyticsChart";
import PostTable from "./components/PostTable";
import ActivityFeed from "./components/ActivityFeed";

import { useState, useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
    localStorage.setItem("theme", theme)
  }, [theme])

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 2000);
  }, [])

  return (
    <>
      <div className="dashboard">
        <Sidebar />

        <main className="main-content">
          <Header
            theme={theme}
            setTheme={setTheme}
          />
          <StatsGrid loading={loading} />
          <AnalyticsChart loading={loading} />
          <PostTable loading={loading} />
          <ActivityFeed />
        </main>
      </div>
    </>
  )
}

export default App
