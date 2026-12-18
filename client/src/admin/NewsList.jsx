import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

export default function NewsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    api
      .get("/api/news/all")
      .then(setPosts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const remove = async (id, title) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await api.del(`/api/news/${id}`);
      setPosts((p) => p.filter((x) => x.id !== id));
    } catch (e) {
      alert(e.message);
    }
  };

  if (loading) return <p className="text-slate-500">Loading…</p>;
  if (error) return <p className="text-red-400">{error}</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-slate-100">News</h1>
        <Link
          to="/admin/news/new"
          className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-4 py-2 rounded-md"
        >
          New post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-slate-500 text-sm">No posts yet.</p>
      ) : (
        <div className="border border-slate-800 rounded-lg divide-y divide-slate-800">
          {posts.map((p) => (
            <div key={p.id} className="flex items-center gap-4 px-4 py-3">
              <div className="flex-1 min-w-0">
                <div className="text-slate-100 truncate">{p.title}</div>
                <div className="text-slate-600 text-xs">
                  {new Date(p.created_at).toLocaleDateString()}
                </div>
              </div>

              <span
                className={`text-xs px-2 py-0.5 rounded ${
                  p.published
                    ? "bg-emerald-950 text-emerald-400"
                    : "bg-slate-800 text-slate-500"
                }`}
              >
                {p.published ? "Published" : "Draft"}
              </span>

              <Link
                to={`/admin/news/${p.id}`}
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
          ))}
        </div>
      )}
    </div>
  );
}
