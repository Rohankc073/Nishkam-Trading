import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-sm ${
      isActive
        ? "bg-slate-800 text-slate-100"
        : "text-slate-400 hover:text-slate-200"
    }`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex">
      <aside className="w-56 border-r border-slate-800 p-4 flex flex-col">
        <div className="mb-8">
          <div className="text-slate-100 font-semibold">Nishkam</div>
          <div className="text-slate-600 text-xs">Trading Academy</div>
        </div>

        <nav className="space-y-1 flex-1">
          <NavLink to="/admin/news" className={linkClass}>
            News
          </NavLink>
          <NavLink to="/admin/promotions" className={linkClass}>
            Promotions
          </NavLink>
        </nav>

        <div className="border-t border-slate-800 pt-4">
          <div className="text-slate-500 text-xs mb-2">{user?.username}</div>
          <button
            onClick={async () => {
              await logout();
              navigate("/admin/login");
            }}
            className="text-slate-400 hover:text-slate-200 text-sm"
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
