import React, { useState, useEffect } from "react";
import ARExperience from "./components/ARExperience";
import axios from "axios";

const BACKEND_URL = "http://localhost:8080"; // Change to your backend API URL

const marker = {
  id: "marker1",
  mindFile: "markers/marker.mind",
  image: "markers/nike.jpg",
  name: "Campaign Marker"
};

function App() {
  const [showAR, setShowAR] = useState(false);
  const [analytics, setAnalytics] = useState({
    totalScans: 0,
    averageTimeSpent: 0,
    uniqueUsers: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/scan/performance`);
      setAnalytics(response.data);
    } catch (error) {
      console.error("Failed to fetch analytics:", error);
    }
  };

  const handleARClose = async (timeSpent) => {
    setShowAR(false);
    if (timeSpent > 0) {
      try {
        await axios.post(`${BACKEND_URL}/api/scan`, {
          markerId: marker.id,
          timeSpent,
        });
        fetchAnalytics();
      } catch (error) {
        console.error("Failed to record scan event:", error);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-white to-gray-100 px-4 pb-10">
      <h1 className="mt-10 mb-2 text-3xl sm:text-4xl font-extrabold text-center text-gray-900">
        Experience Print Come to Life
      </h1>

      <div className="flex flex-col items-center bg-white rounded-2xl shadow-xl py-8 px-6 my-8">
        {/* Marker preview (image for user reference) */}
        <div className="mb-4 flex justify-center w-48 h-48 sm:w-64 sm:h-64 border-4 border-gray-300 rounded-lg overflow-hidden bg-white">
          <img
            src={`/${marker.image}`}
            alt={marker.name}
            className="object-contain w-full h-full"
          />
        </div>

        {/* Button to start AR experience and request camera */}
        <button
          onClick={() => setShowAR(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded text-lg shadow-lg transition"
        >
          Scan Marker with Camera
        </button>

        <span className="mt-3 text-sm text-gray-500 text-center max-w-xs">
          Point your camera at the marker above.<br />
          Content plays <b>only when the marker is visible.</b>
        </span>
      </div>

      {/* AR Experience overlay */}
      {showAR && (
        <ARExperience
          markerFile={marker.mindFile}
          onClose={handleARClose}
        />
      )}

      {/* Campaign analytics panel */}
      <div className="mt-10 w-full max-w-md bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
        <h2 className="text-2xl font-semibold mb-2 text-gray-800 text-center">
          Campaign Analytics
        </h2>
        <div className="flex justify-around w-full mt-3">
          <div className="flex flex-col items-center">
            <span className="text-base text-gray-500">Total Scans</span>
            <span className="text-2xl font-bold mt-1">{analytics.totalScans}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-base text-gray-500">Avg. Time</span>
            <span className="text-2xl font-bold mt-1">{analytics.averageTimeSpent} s</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-base text-gray-500">Unique Users</span>
            <span className="text-2xl font-bold mt-1">{analytics.uniqueUsers}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
