import { useState } from 'react';
import type { WeeklyReportItem } from '../../shared/types/api.types';
import { updatePerformance, deletePerformance } from '../../shared/api/performance.api';
import { cleanRevenueInput, isValidRevenue } from './RevenueForm';
import { formatAUD } from './ReportTable';

interface Props {
  items: WeeklyReportItem[];
  onChanged: () => void;
}

type Note = { type: 'ok' | 'error'; text: string } | null;

export default function RevenueManager({ items, onChanged }: Props) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [value, setValue] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note>(null);

  const rows = [...items].sort((a, b) => b.revenue - a.revenue);
  const missingIds = rows.some((r) => r.recordId === undefined);

  function startEdit(item: WeeklyReportItem) {
    setEditingId(item.recordId ?? null);
    setValue(String(item.revenue));
    setDeletingId(null);
    setNote(null);
  }

  async function saveEdit(item: WeeklyReportItem) {
    if (item.recordId === undefined) return;
    if (!isValidRevenue(value)) {
      setNote({ type: 'error', text: 'Use a number of 0 or more with up to 2 decimals, for example 3500.50.' });
      return;
    }
    const amount = Number(value);
    if (amount === item.revenue) {
      setEditingId(null);
      return;
    }
    setBusy(true);
    setNote(null);
    try {
      // ticketsSold and screenings are sent back unchanged, because the API clears them if they are left out
      await updatePerformance(item.recordId, {
        revenue: amount,
        ticketsSold: item.ticketsSold ?? null,
        screenings: item.screenings ?? null,
      });
      setNote({ type: 'ok', text: `Updated ${item.title} from ${formatAUD(item.revenue)} to ${formatAUD(amount)}.` });
      setEditingId(null);
      onChanged();
    } catch (err) {
      setNote({ type: 'error', text: err instanceof Error ? err.message : 'Could not update the revenue.' });
    } finally {
      setBusy(false);
    }
  }

  async function confirmDelete(item: WeeklyReportItem) {
    if (item.recordId === undefined) return;
    setBusy(true);
    setNote(null);
    try {
      await deletePerformance(item.recordId);
      setNote({ type: 'ok', text: `Deleted the ${formatAUD(item.revenue)} record for ${item.title}.` });
      setDeletingId(null);
      onChanged();
    } catch (err) {
      setNote({ type: 'error', text: err instanceof Error ? err.message : 'Could not delete the record.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="nf-manager" aria-labelledby="manager-h">
      <h2 id="manager-h" className="nf-row-title">Correct or delete revenue</h2>
      <p className="p-hint">
        Entered the wrong amount? Edit it here. Deleting removes the record for this movie and week, so it
        can be entered again.
      </p>

      {note && (
        <div className={`p-banner ${note.type}`} role={note.type === 'error' ? 'alert' : 'status'}>
          {note.text}
        </div>
      )}

      {missingIds && (
        <div className="p-banner error" role="alert">
          Editing is unavailable because the API did not return record IDs. Pull the latest backend and restart it.
        </div>
      )}

      <div className="p-table-wrap">
        <table className="p-table">
          <thead>
            <tr>
              <th scope="col">Movie</th>
              <th scope="col" className="num">Revenue (AUD)</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => {
              const id = item.recordId;
              const isEditing = id !== undefined && editingId === id;
              const isDeleting = id !== undefined && deletingId === id;
              return (
                <tr key={item.recordId ?? item.movieId}>
                  <td>{item.title}</td>

                  <td className="num">
                    {isEditing ? (
                      <input
                        className="nf-inline-input"
                        inputMode="decimal"
                        value={value}
                        onChange={(e) => setValue(cleanRevenueInput(e.target.value))}
                        aria-label={`New revenue for ${item.title}`}
                        autoFocus
                      />
                    ) : (
                      formatAUD(item.revenue)
                    )}
                  </td>

                  <td>
                    {id === undefined ? (
                      <span className="p-hint">Not available</span>
                    ) : isEditing ? (
                      <div className="nf-card-actions">
                        <button type="button" className="p-btn nf-small" onClick={() => saveEdit(item)} disabled={busy}>
                          {busy ? 'Saving…' : 'Save'}
                        </button>
                        <button type="button" className="p-btn secondary nf-small" onClick={() => setEditingId(null)} disabled={busy}>
                          Cancel
                        </button>
                      </div>
                    ) : isDeleting ? (
                      <div className="nf-card-actions">
                        <span>Delete this record?</span>
                        <button type="button" className="p-btn nf-danger-solid nf-small" onClick={() => confirmDelete(item)} disabled={busy}>
                          {busy ? 'Deleting…' : 'Yes, delete'}
                        </button>
                        <button type="button" className="p-btn secondary nf-small" onClick={() => setDeletingId(null)} disabled={busy}>
                          No
                        </button>
                      </div>
                    ) : (
                      <div className="nf-card-actions">
                        <button type="button" className="p-btn secondary nf-small" onClick={() => startEdit(item)} disabled={busy}>
                          Edit
                        </button>
                        <button
                          type="button"
                          className="p-btn secondary nf-danger nf-small"
                          onClick={() => { setDeletingId(id); setEditingId(null); setNote(null); }}
                          disabled={busy}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}