import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthGate from "./components/AuthGate";

import DashboardLayout from "./layouts/DashboardLayout";
import Overview from "./pages/Overview";
import Fueling from "./pages/Fueling";
import Body from "./pages/Body";
import Cardio from "./pages/Cardio";
import Training from "./pages/Training";

export default function App() {
  return (
    <AuthGate>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="fueling" element={<Fueling />} />
            <Route path="body" element={<Body />} />
            <Route path="cardio" element={<Cardio />} />
            <Route path="training" element={<Training />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthGate>
  );
}