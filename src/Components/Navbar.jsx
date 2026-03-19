import React, { useState } from "react";

export default function Navbar({
  setCategory,
  setSearchText,
  toggleTheme,
  theme,
  setCountry,
}) {
  const [input, setInput] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchText(input);
  };

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg ${
          theme === "light" ? "bg-light navbar-light" : "bg-dark navbar-dark"
        }`}
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <span className="badge bg-primary">NewsMag</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {/* LEFT SIDE */}
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <button className="btn nav-link" onClick={() => setCategory("general")}>
                  Home
                </button>
              </li>

              {/* CATEGORY DROPDOWN */}
              <li className="nav-item dropdown">
                <button className="btn nav-link dropdown-toggle" data-bs-toggle="dropdown">
                  Categories
                </button>

                <ul className="dropdown-menu">
                  <li><button className="dropdown-item" onClick={() => setCategory("technology")}>Technology</button></li>
                  <li><button className="dropdown-item" onClick={() => setCategory("entertainment")}>Entertainment</button></li>
                  <li><button className="dropdown-item" onClick={() => setCategory("sports")}>Sports</button></li>
                  <li><button className="dropdown-item" onClick={() => setCategory("health")}>Health</button></li>
                  <li><button className="dropdown-item" onClick={() => setCategory("business")}>Business</button></li>
                </ul>
              </li>

              {/* COUNTRY DROPDOWN */}
              <li className="nav-item dropdown ms-3">
                <button className="btn nav-link dropdown-toggle" data-bs-toggle="dropdown">
                  🌍 Country
                </button>

                <ul className="dropdown-menu">
                  <li><button className="dropdown-item" onClick={() => setCountry("us")}>🇺🇸 USA</button></li>
                  <li><button className="dropdown-item" onClick={() => setCountry("in")}>🇮🇳 India</button></li>
                  <li><button className="dropdown-item" onClick={() => setCountry("gb")}>🇬🇧 UK</button></li>
                  <li><button className="dropdown-item" onClick={() => setCountry("au")}>🇦🇺 Australia</button></li>
                  <li><button className="dropdown-item" onClick={() => setCountry("ca")}>🇨🇦 Canada</button></li>
                  <li><button className="dropdown-item" onClick={() => setCountry("fr")}>🇫🇷 France</button></li>
                  <li><button className="dropdown-item" onClick={() => setCountry("de")}>🇩🇪 Germany</button></li>
                </ul>
              </li>
            </ul>

            {/* SEARCH BAR */}
            <form className="d-flex" onSubmit={handleSearch}>
              <input
                className="form-control me-2"
                type="text"
                placeholder="Search news..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button className="btn btn-outline-primary">Search</button>
            </form>

            {/* THEME TOGGLE */}
            <button className="btn btn-warning ms-3" onClick={toggleTheme}>
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
