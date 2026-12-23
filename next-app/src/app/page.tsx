import Link from 'next/link';
export default function Home() {
  return (<main className="mx-auto max-w-3xl p-8">
    <p className="text-sm uppercase tracking-wide text-slate-500">Option B preview — Phase 1</p>
    <h1 className="mt-2 text-3xl font-bold">Social Media Content Calendar</h1>
    <p className="mt-4">This is the new one-project skeleton, beside the live old app. Same screens will move here one by one, with your approval at each gate.</p>
    <nav className="mt-6 flex gap-4"><Link className="underline" href="/auth">Login</Link><Link className="underline" href="/calendar">Calendar</Link></nav>
  </main>);
}
