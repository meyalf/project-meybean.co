import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoadingScreen from "./components/LoadingScreen";
import BackToTop from "./components/BackToTop";
import PageTransition from "./components/PageTransition";
import { CartProvider } from "./components/Cart";
import Home from "./pages/Home";
import Beans from "./pages/Beans";
import Process from "./pages/Process";
import Story from "./pages/Story";
import Order from "./pages/Order";
import NotFound from "./pages/NotFound";
import "./index.css";

function AppRoutes() {
  const location = useLocation();
  return (
    <PageTransition key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/beans" element={<Beans />} />
        <Route path="/process" element={<Process />} />
        <Route path="/story" element={<Story />} />
        <Route path="/order" element={<Order />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  if (loading) return <LoadingScreen onDone={() => setLoading(false)} />;

  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <AppRoutes />
        <BackToTop />
      </CartProvider>
    </BrowserRouter>
  );
}
