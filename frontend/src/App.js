import React from "react";
import EditorialPortfolio from "./EditorialPortfolio";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

function App() {
  useSmoothScroll();
  return <EditorialPortfolio />;
}

export default App;
