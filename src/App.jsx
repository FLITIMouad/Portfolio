import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import PortfolioPage from "@pages/PortfolioPage";

const TerminalPage = lazy(() => import("@pages/TerminalPage"));

const App = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<p className="p-6" role="status">Opening terminal…</p>}>
        <Routes>
          <Route path="/terminal" element={<TerminalPage />} />
          <Route path="/" element={<PortfolioPage />} />
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
