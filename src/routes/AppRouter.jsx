
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import FloatingWhatsApp from "../components/common/FloatingWhatsApp";
import FloatingScroll from "../components/common/FloatingScroll";


const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-[#4F46E5]">404</h1>
      <p className="mt-4 text-lg text-slate-600">
        Sorry, the page you're looking for doesn't exist.
      </p>
    </div>
  );
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      
       <FloatingScroll />
       <FloatingWhatsApp />
    </BrowserRouter>
  );
};

export default AppRouter;
