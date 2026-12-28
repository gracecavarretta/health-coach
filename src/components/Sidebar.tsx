import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Utensils,
  HeartPulse,
  Footprints,
  Dumbbell,
  Activity,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { supabase } from "../lib/supabase";

const navigation = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Fueling", path: "/fueling", icon: Utensils },
  { name: "Body", path: "/body", icon: HeartPulse },
  { name: "Cardio", path: "/cardio", icon: Footprints },
  { name: "Training", path: "/training", icon: Dumbbell },
];

export default function Sidebar() {
  const [logoutError, setLogoutError] = useState("");

  async function signOut() {
    setLogoutError("");
    const { error } = await supabase.auth.signOut();
    if (error) setLogoutError(error.message);
  }

  return (
    <aside className="sidebar">
      <div className="brand">
        <Activity size={24} />
        <span>Health Coach</span>
      </div>

      <nav>
        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon size={20} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-account">
        {logoutError && <p className="sidebar-error" role="alert">{logoutError}</p>}
        <button
          className="nav-item logout-button"
          type="button"
          aria-label="Sign out"
          onClick={signOut}
        >
          <LogOut size={20} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}