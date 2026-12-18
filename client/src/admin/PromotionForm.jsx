import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";

export default function PromotionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    description: "",
    image_path: "",
    starts_on: "",
    ends_on: "",
    active: 1,
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!editing) return;
    api
      .get(`/api/promotions/${id}`)
      .then((p) =>
        setForm({
          ...p,
          // MySQL DATE comes back as an ISO string; date inputs need YYYY-MM-DD
          starts_on: p.starts_on ? p.starts_on.slice(0, 10) : "",
          ends_on: p.ends_on ? p.ends_on.slice(0, 10) : "",
          description: p.description || "",
          image_path: p.image_path || "",
        }),
      )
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

    if (form.starts_on && form.ends_on && form.starts_on > form.ends_on) {
      return setError("End date must be after the start date");
    }

    setBusy(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        image_path: form.image_path || null,
        starts_on: form.starts_on || null,
        ends_on: form.ends_on || null,
        active: form.active ? 1 : 0,
      };
      if (editing) await api.put(`/api/promotions/${id}`, payload);
      else await api.post("/api/promotions", payload);
      navigate("/admin/promotions");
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
        {editing ? "Edit promotion" : "New promotion"}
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
            Description
          </label>
          <textarea
            rows={6}
            className={input}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-400 text-sm mb-1.5">
              Starts on
            </label>
            <input
              type="date"
              className={input}
              value={form.starts_on}
              onChange={(e) => setForm({ ...form, starts_on: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-1.5">
              Ends on
            </label>
            <input
              type="date"
              className={input}
              value={form.ends_on}
              onChange={(e) => setForm({ ...form, ends_on: e.target.value })}
            />
          </div>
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
            checked={Boolean(form.active)}
            onChange={(e) =>
              setForm({ ...form, active: e.target.checked ? 1 : 0 })
            }
          />
          Active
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
            onClick={() => navigate("/admin/promotions")}
            className="text-slate-400 hover:text-slate-200 px-5 py-2.5 text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
