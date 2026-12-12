import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Resume from "./pages/Resume/Resume";
import Navbar from "./components/Navbar";
import Home from "./pages/Dashboard";
import { dashboardData } from "../public/assets/data";
import { navList, engineeringData, diyData } from "../public/assets/data";
import Project from "./pages/Project";
import DIY from "./pages/DIY";
import Engineering from "./pages/Engineering";
import "./index.css";

const App = () => {
  return (
    <main className="main-body-container">
      <Router>
        <Navbar itemsArray={navList.itemsArray} />
        <section className="pt-6 sm:pt-8 lg:pt-12 pb-6 lg:pb-4 px-4 sm:px-6 lg:px-10">
          <Routes>
            <Route
              path="/"
              element={<Home itemsArray={dashboardData.itemsArray} />}
            />
            <Route path="/project/:id" element={<Project />} />
            <Route
              path="/DIY"
              element={<DIY projects={diyData.projects} />}
            />
            <Route
              path="/Projects"
              element={<Engineering categories={engineeringData.categories} />}
            />
            {/* Old URL, kept so existing links still work */}
            <Route
              path="/Engineering"
              element={<Navigate to="/Projects" replace />}
            />
            <Route path="/Resume" element={<Resume />} />
          </Routes>
        </section>
      </Router>
    </main>
  );
};

export default App;
