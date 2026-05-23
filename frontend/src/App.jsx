import { useState } from "react";
import axios from "axios";

import DashboardSection from "./components/DashboardSection";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import UploadSection from "./components/UploadSection";
import InsightSection from "./components/InsightSection";
import ChatSection from "./components/ChatSection";
import LoadingSpinner from "./components/LoadingSpinner";
import Footer from "./components/Footer";
import AnalyticsCards from "./components/AnalyticsCards";
import DataPreviewTable from "./components/DataPreviewTable";
import { generateCharts } from "./utils/chartGenerator";
import InsightCards from "./components/InsightCards";
import ReportExport from "./components/ReportExport";
import KPISection from "./components/KPISection";

function App() {

  const [data, setData] = useState(null);

  const [insights, setInsights] = useState("");

  const [dashboard, setDashboard] = useState(null);

  const [chatHistory, setChatHistory] = useState([]);

  const [loading, setLoading] = useState(false);

  const [started, setStarted] = useState(false);

  // GENERATE DASHBOARD
  const generateDashboard = async () => {

    try {

      setLoading(true);

      console.log("Generating smart dashboard...");

      const charts = generateCharts(data);

      console.log("GENERATED CHARTS:");
      console.log(charts);

      setDashboard({
        charts
      });

    } catch (error) {

      console.log(error);

      alert("Dashboard generation failed");

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="min-h-screen bg-[#020617] text-white">

      <Navbar />

      {

        !started ? (

          <HeroSection setStarted={setStarted} />

        ) : (

          <div
  id="dashboard-report"
  className="px-6 md:px-16 py-10"
>

            {/* UPLOAD */}
            <UploadSection
              setData={setData}
              setInsights={setInsights}
              setLoading={setLoading}
            />

            {/* LOADING */}
            {loading && <LoadingSpinner />}

            {/* DATASET INFO */}
              {data && (
              <>

                <AnalyticsCards data={data} />
                <KPISection data={data} />
                <DataPreviewTable data={data} />
                <InsightCards data={data} />
                <ReportExport />
              </>
            )}

            {/* INSIGHTS */}
            {insights && (
              <InsightSection insights={insights} />
            )}

            {/* CHAT */}
            {data && (
              <ChatSection
                chatHistory={chatHistory}
                setChatHistory={setChatHistory}
                setLoading={setLoading}
              />
            )}

            {/* DASHBOARD BUTTON */}
            {data && (

              <div className="mt-8">

                <button
                  onClick={generateDashboard}
                  className="
                    px-6
                    py-3
                    bg-cyan-500
                    hover:bg-cyan-400
                    rounded-xl
                    font-semibold
                    transition-all
                  "
                >
                  Generate AI Dashboard
                </button>

              </div>

            )}

            {/* DASHBOARD */}
            {dashboard && data && (

              <DashboardSection dashboard={dashboard} data={data} />

            )}

          </div>

        )

      }

      <Footer />

    </div>
  );
}

export default App;