import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import FileInput from "../components/FileInput";

function Home() {
  // dark theme
    const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-bs-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);



  return (
    <div className="d-flex flex-column min-vh-100 overflow-hidden">
      {/* Navbar */}
      <Navbar state={darkMode} setState={setDarkMode} />
      <main className="flex-grow-1 d-flex align-items-center py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8">
              <div className="text-center mb-5">
                <h1 className="display-6 fw-bold mb-3">
                  Upload an Image to Identify Objects
                </h1>
              </div>
            {/* File input logic */}
            <FileInput />

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
