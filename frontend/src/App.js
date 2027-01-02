import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import EditorialPortfolio from "./EditorialPortfolio";
import BlogArticle from "./BlogArticle";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EditorialPortfolio />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />
        <Route path="*" element={<EditorialPortfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
