
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getNoteById,
  updateNote,
} from "../services/noteService";

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing note
  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getNoteById(id);

        setTitle(data.note.title);
        setBody(data.note.body);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to fetch note."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  // Update note
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("Title and content cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateNote(id, {
        title: title.trim(),
        body: body.trim(),
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update note."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080c16] text-slate-400">
        Loading note...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080c16] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/"
          className="text-sm text-slate-400 hover:text-violet-400"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8 mt-8">
          <p className="text-sm font-medium text-violet-400">
            YOUR WORKSPACE
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Edit your note
          </h1>

          <p className="mt-2 text-slate-400">
            Update your thoughts and save your changes.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-[#111827] p-5 sm:p-8"
        >
          {error && (
            <div className="mb-5 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <label className="mb-2 block text-sm font-medium text-slate-300">
            Note title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={150}
            className="mb-6 w-full rounded-xl border border-white/10 bg-[#080c16] px-4 py-3 text-white outline-none focus:border-violet-500"
          />

          <label className="mb-2 block text-sm font-medium text-slate-300">
            Note content
          </label>

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={14}
            className="w-full resize-y rounded-xl border border-white/10 bg-[#080c16] px-4 py-4 leading-7 text-white outline-none focus:border-violet-500"
          />

          <div className="mt-6 flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Link
              to="/"
              className="rounded-xl border border-white/10 px-6 py-3 text-center text-sm text-slate-300 hover:bg-white/5"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold hover:bg-violet-500 disabled:opacity-50"
            >
              {saving ? "Updating..." : "Update Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditNote;
