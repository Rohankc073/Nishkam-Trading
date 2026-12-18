import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";

/* must match CATEGORIES in client/src/pages/News.jsx, minus "All News" */
const CATEGORIES = [
  "Market Analysis",
  "Academy Updates",
  "Trading Insights",
  "Economy",
  "Events",
  "Press Releases",
];

export default function NewsForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    body: "",
    image_path: "",
    category: "",
    published: 0,
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!editing) return;
    api
      .get("/api/news/all")
      .then((all) => {
        const post = all.find((p) => String(p.id) === id);
        if (post) setForm({ ...post, category: post.category || "" });
        else setError("Post not found");
      })
      .catch((e) => setError(e.message));
  }, [id, editing]);

  const uploadImage = async (file) => {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("image", file);
      const { path } = await api.post("/api/upload", fd);
      setForm((f) => ({ ...f, image_path: path }));
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    setError("");
    setBusy(true);
    try {
      const payload = {
        title: form.title,
        body: form.body,
        image_path: form.image_path || null,
        category: form.category || null,
        published: form.published ? 1 : 0,
      };
      if (editing) await api.put(`/api/news/${id}`, payload);
      else await api.post("/api/news", payload);
      navigate("/admin/news");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const input =
    "w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600";

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-semibold text-slate-100 mb-6">
        {editing ? "Edit post" : "New post"}
      </h1>

      <div className="space-y-4">
        <div>
          <label className="block text-slate-400 text-sm mb-1.5">Title</label>
          <input
            className={input}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-slate-400 text-sm mb-1.5">
            Category
          </label>
          <select
            className={input}
            value={form.category || ""}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="">— No category —</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <p className="text-slate-600 text-xs mt-1.5">
            Controls which tab the post appears under on the news page.
          </p>
        </div>

        <div>
          <label className="block text-slate-400 text-sm mb-1.5">Body</label>
          <textarea
            rows={10}
            className={input}
            value={form.body || ""}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
          />
          <p className="text-slate-600 text-xs mt-1.5">
            Leave a blank line between paragraphs — that's what creates the
            breaks on the published page.
          </p>
        </div>

        <div>
          <label className="block text-slate-400 text-sm mb-1.5">Image</label>
          {form.image_path && (
            <div className="mb-2 flex items-center gap-3">
              <img
                src={form.image_path}
                alt=""
                className="h-20 w-32 object-cover rounded border border-slate-800"
              />
              <button
                onClick={() => setForm({ ...form, image_path: "" })}
                className="text-slate-500 hover:text-red-400 text-sm"
              >
                Remove
              </button>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => uploadImage(e.target.files[0])}
            className="text-slate-400 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-slate-800 file:text-slate-300"
          />
          {uploading && (
            <p className="text-slate-500 text-sm mt-1">Uploading…</p>
          )}
        </div>

        <label className="flex items-center gap-2 text-slate-300 text-sm">
          <input
            type="checkbox"
            checked={Boolean(form.published)}
            onChange={(e) =>
              setForm({ ...form, published: e.target.checked ? 1 : 0 })
            }
          />
          Published
        </label>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button
            onClick={save}
            disabled={busy || uploading}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-5 py-2.5 rounded-md text-sm font-medium"
          >
            {busy ? "Saving…" : "Save"}
          </button>
          <button
            onClick={() => navigate("/admin/news")}
            className="text-slate-400 hover:text-slate-200 px-5 py-2.5 text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
