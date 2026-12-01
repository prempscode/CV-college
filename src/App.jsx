import { Route, Routes, BrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./Pages/Home";
import LLOT from "./Pages/LLOT";
import About from "./Pages/About";
import LessonDetail from "./Pages/LessonDetail";
import College from "./Pages/College";

const App = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/llot" element={<LLOT />} />
          <Route path="/llot/:id" element={<LessonDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/college" element={<College />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
