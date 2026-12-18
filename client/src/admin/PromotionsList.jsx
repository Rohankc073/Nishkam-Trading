import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

export default function PromotionsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/api/promotions/all")
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id, title) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await api.del(`/api/promotions/${id}`);
      setItems((p) => p.filter((x) => x.id !== id));
    } catch (e) {
      alert(e.message);
    }
  };

  // a promotion is live only if active AND inside its date window
  const status = (p) => {
    const today = new Date().toISOString().slice(0, 10);
    if (!p.active)
      return { label: "Inactive", cls: "bg-slate-800 text-slate-500" };
    if (p.starts_on && p.starts_on.slice(0, 10) > today)
      return { label: "Scheduled", cls: "bg-amber-950 text-amber-400" };
    if (p.ends_on && p.ends_on.slice(0, 10) < today)
      return { label: "Expired", cls: "bg-slate-800 text-slate-500" };
    return { label: "Live", cls: "bg-emerald-950 text-emerald-400" };
  };

  const fmt = (d) => (d ? new Date(d).toLocaleDateString() : "—");

  if (loading) return <p className="text-slate-500">Loading…</p>;
  if (error) return <p className="text-red-400">{error}</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-slate-100">Promotions</h1>
        <Link
          to="/admin/promotions/new"
          className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-4 py-2 rounded-md"
        >
          New promotion
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="text-slate-500 text-sm">No promotions yet.</p>
      ) : (
        <div className="border border-slate-800 rounded-lg divide-y divide-slate-800">
          {items.map((p) => {
            const s = status(p);
            return (
              <div key={p.id} className="flex items-center gap-4 px-4 py-3">
                <div className="flex-1 min-w-0">
                  <div className="text-slate-100 truncate">{p.title}</div>
                  <div className="text-slate-600 text-xs">
                    {fmt(p.starts_on)} → {fmt(p.ends_on)}
                  </div>
                </div>

                <span className={`text-xs px-2 py-0.5 rounded ${s.cls}`}>
                  {s.label}
                </span>

                <Link
                  to={`/admin/promotions/${p.id}`}
                  className="text-slate-400 hover:text-slate-200 text-sm"
                >
                  Edit
                </Link>
                <button
                  onClick={() => remove(p.id, p.title)}
                  className="text-slate-600 hover:text-red-400 text-sm"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
