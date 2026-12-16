
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  getAllNotes,
  deleteNote,
} from "../services/noteService";
import { summarizeNote } from "../services/aiService";
import NoteCard from "../components/NoteCard";

function Home() {
  const { user, logout } = useAuth();

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [aiLoadingId, setAiLoadingId] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [summaryLength, setSummaryLength] = useState("medium");

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllNotes();
      setNotes(data.notes || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to fetch notes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const filteredNotes = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return notes;

    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.body.toLowerCase().includes(query)
    );
  }, [notes, search]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((note) => note._id !== id));

      if (aiResult?.noteId === id) {
        setAiResult(null);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete note.");
    }
  };

  const handleSummarize = async (id) => {
    try {
      setAiLoadingId(id);
      setAiResult(null);

      const data = await summarizeNote(id, summaryLength);

      setAiResult({
        noteId: id,
        summary: data.summary,
        length: data.length,
      });
    } catch (err) {
      const status = err.response?.status;

      if (status === 429) {
        setError(
          err.response?.data?.message ||
          "You've reached the AI request limit. Try again later."
        );
      } else {
        setError(
          err.response?.data?.message ||
          "Failed to generate AI summary."
        );
      }
    } finally {
      setAiLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#080c16] text-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

        {/* Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              NOTE-BOOK<span className="text-violet-400"> AI</span>
            </h1>
            {/* <p className="mt-1 text-sm text-slate-400">
              Your thoughts, organized with AI.
            </p> */}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="rounded-lg border cursor-pointer border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5 capitalize"
            >
              {/* {user?.name || "Profile"} */}
              profile
            </Link>

            <button
              onClick={logout}
              className="rounded-lg cursor-pointer bg-white/5 px-4 py-2 text-sm text-slate-300 hover:bg-white/10"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Welcome */}
        <section className="mb-8">
          <p className="text-sm text-violet-400">YOUR WORKSPACE</p>
          <h2 className="mt-2 text-3xl font-bold">
            Welcome back,
            <span className="capitalize text-fuchsia-900"> {user?.name || "there"} </span>
          </h2>
          <p className="mt-2 text-slate-400">
            Capture ideas. Organize thoughts. Let AI help.
          </p>
        </section>

        {/* Search and Create */}
        <section className="mb-8 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            placeholder="Search your notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm outline-none placeholder:text-slate-500 focus:border-violet-500"
          />

          <Link
            to="/notes/create"
            className="rounded-xl bg-violet-600 px-6 py-3 text-center text-sm font-semibold hover:bg-violet-500"
          >
            + Create Note
          </Link>
        </section>

        {/* Summary length */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="text-sm text-slate-400">
            AI summary length:
          </span>

          <select
            value={summaryLength}
            onChange={(e) => setSummaryLength(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#111827] px-3 py-2 text-sm text-white outline-none"
          >
            <option value="short">Short</option>
            <option value="medium">Medium</option>
            <option value="detailed">Detailed</option>
          </select>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            <p>{error}</p>
            <button onClick={() => setError("")}>✕</button>
          </div>
        )}

        {/* AI Result */}
        {aiResult && (
          <section className="mb-8 rounded-2xl border border-violet-500/30 bg-violet-500/10 p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="font-semibold text-violet-300">
                ✦ AI Generated Summary
              </h3>

              <button
                onClick={() => setAiResult(null)}
                className="text-sm text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>

            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-200">
              {aiResult.summary}
            </p>

            <p className="mt-4 text-xs capitalize text-slate-500">
              Summary type: {aiResult.length}
            </p>
          </section>
        )}

        {/* Notes */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-semibold">Your Notes</h3>
            <span className="text-sm text-slate-500">
              {filteredNotes.length} notes
            </span>
          </div>

          {loading ? (
            <div className="py-20 text-center text-slate-400">
              Loading your notes...
            </div>
          ) : filteredNotes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 py-20 text-center">
              <h3 className="text-lg font-semibold">
                {search ? "No matching notes" : "No notes yet"}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {search
                  ? "Try a different search term."
                  : "Create your first note and start organizing your thoughts."}
              </p>

              {!search && (
                <Link
                  to="/notes/create"
                  className="mt-5 inline-block rounded-lg bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500"
                >
                  Create your first note
                </Link>
              )}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onDelete={handleDelete}
                  onSummarize={handleSummarize}
                  aiLoading={aiLoadingId === note._id}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Home;
