import { useState } from "react";
import Navbar from "./Components/Navbar";
import NewsBoard from "./Components/NewsBoard";

export default function App() {
  const [category, setCategory] = useState("general");
  const [searchText, setSearchText] = useState("");
  const [theme, setTheme] = useState("dark");
  const [country, setCountry] = useState("us");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
    document.body.style.backgroundColor = theme === "light" ? "#121212" : "white";
  };

  return (
    <div>
      <Navbar
        setCategory={setCategory}
        setSearchText={setSearchText}
        toggleTheme={toggleTheme}
        theme={theme}
        setCountry={setCountry}
      />

      <NewsBoard
        category={category}
        searchText={searchText}
        theme={theme}
        country={country}
      />
    </div>
  );
}
