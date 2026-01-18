import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./components/home";
import Posts from "./components/posts";
import Post from "./components/post";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <nav className="nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "link active" : "link"
          }
        >
          Главная
        </NavLink>

        <NavLink
          to="/articles"
          className={({ isActive }) =>
            isActive ? "link active" : "link"
          }
        >
          Статьи
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Posts />} />
        <Route path="/articles/:id" element={<Post />} />
      </Routes>
    </div>
  );
};

export default App;
