import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Technology = lazy(() => import("./pages/Technology"));
const About = lazy(() => import("./pages/About"));
const Tests = lazy(() => import("./pages/Tests"));
const Contact = lazy(() => import("./pages/Contact"));

export default function App() {
  return (
    <Suspense fallback={<div className="h-screen" aria-busy="true" />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="market-dashboard" element={<Dashboard />} />
          <Route path="technology" element={<Technology />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="tests" element={<Tests />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
