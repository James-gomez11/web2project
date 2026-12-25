import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ admin = false }) {
  return <div className="dashboard-shell"><Sidebar admin={admin} /><main className="dashboard-main"><Outlet /></main></div>;
}
