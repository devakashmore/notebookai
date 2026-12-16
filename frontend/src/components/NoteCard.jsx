
import { Link } from "react-router-dom";

function NoteCard({ note, onDelete, onSummarize, aiLoading }) {
  const formattedDate = new Date(note.updatedAt).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  return (
    <article className="group rounded-2xl border border-white/10 bg-[#111827]/80 p-5 transition hover:border-violet-500/40 hover:bg-[#151e30]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="line-clamp-1 text-lg font-semibold text-white">
          {note.title}
        </h3>

        <span className="shrink-0 text-xs text-slate-500">
          {formattedDate}
        </span>
      </div>

      <p className="mb-6 line-clamp-4 min-h-20 whitespace-pre-wrap text-sm leading-6 text-slate-400">
        {note.body}
      </p>

      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
        <Link
          to={`/notes/edit/${note._id}`}
          className="rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10"
        >
          Edit
        </Link>

        <button
          onClick={() => onSummarize(note._id)}
          disabled={aiLoading}
          className="rounded-lg bg-violet-500/15 px-3 py-2 text-xs font-medium text-violet-300 hover:bg-violet-500/25 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {aiLoading ? "Generating..." : "✦ AI Summary"}
        </button>

        <button
          onClick={() => onDelete(note._id)}
          className="ml-auto rounded-lg px-3 py-2 text-xs text-red-400 hover:bg-red-500/10"
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default NoteCard;
