import React from "react";

function Navbar({ state, setState}) {
  return (
    <>
      <header className="d-flex align-items-center justify-content-between py-3 px-3 px-md-5 border-bottom">
        <div className="d-flex align-items-center gap-3">
          <div className="logo-icon">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z"
                fill="currentColor"
              ></path>
            </svg>
          </div>
          <h2 className="m-0 fw-bold">Object Identifier</h2>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div className="d-flex gap-2 gap-md-4">
            <a className="nav-link" href="#">
              Home
            </a>
            <a className="nav-link" href="#">
              About
            </a>
            <a className="nav-link" href="#">
              Contact
            </a>
          </div>
          <div className="d-flex gap-2 ms-3">
            <button
              className="btn btn-primary btn-sm"
              onClick={() => console.log("Sign Up clicked")}
            >
              Sign Up
            </button>
            <button
              className="btn btn-outline-secondary btn-sm d-flex align-items-center"
              onClick={() => setState(!state)}
              aria-label={
                state ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              {state ? (
                <i className="bi bi-sun-fill"></i>
              ) : (
                <i className="bi bi-moon-stars-fill"></i>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
