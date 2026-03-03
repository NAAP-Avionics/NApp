export default function LoginPage() {
  return (
    <main className="container">
      <h1>NApp Web Admin Login</h1>
      <div className="card">
        <p>Email/password form placeholder with JWT login flow.</p>
        <p>On success, route by role to `/admin/*` dashboards.</p>
      </div>
    </main>
  );
}
