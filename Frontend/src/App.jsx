import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero.jsx";

import SearchResults from "./Pages/SearchResults";
import History from "./Pages/History";
import Settings from "./Pages/Settings";
import Images from "./Pages/Images.jsx"



const App = () => {
  return (
    <BrowserRouter>
         
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Hero />}
        />

        <Route
          path="/search"
          element={<SearchResults />}
        />

        <Route
          path="/history"
          element={<History />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />
        <Route
        path="/search/images"
        element={<Images/>}
        />
        <Route
        path="/app"
        element={<App/>}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;