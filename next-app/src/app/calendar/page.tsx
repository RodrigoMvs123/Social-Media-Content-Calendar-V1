const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
export default function CalendarPage() {
  return (<main className="mx-auto max-w-5xl p-8">
    <h1 className="text-2xl font-bold">Calendar</h1>
    <p className="mt-2 text-slate-600">Calendar shell — your real posts move here in Phase 3.</p>
    <div className="mt-6 grid grid-cols-7 gap-2" aria-label="Calendar shell">{days.map(d=>(<div key={d} className="min-h-24 rounded border p-2"><span className="text-sm font-semibold">{d}</span></div>))}</div>
  </main>);
}
