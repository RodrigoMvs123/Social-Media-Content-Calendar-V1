export default function AuthPage() {
  return (<main className="mx-auto max-w-md p-8">
    <h1 className="text-2xl font-bold">Login</h1>
    <p className="mt-2 text-slate-600">Preview shell only — real login arrives in Phase 2 (PostgreSQL + scrypt). Do not enter real credentials here yet.</p>
    <form className="mt-6 space-y-4" aria-label="Login form">
      <label className="block">Email<input className="mt-1 w-full rounded border p-2" type="email" name="email" autoComplete="email" /></label>
      <label className="block">Password<input className="mt-1 w-full rounded border p-2" type="password" name="password" autoComplete="current-password" /></label>
      <button className="rounded bg-slate-900 px-4 py-2 text-white" type="submit" disabled>Login (Phase 2)</button>
    </form>
  </main>);
}
