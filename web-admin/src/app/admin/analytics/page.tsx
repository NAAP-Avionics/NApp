import { AdminNav } from '@/components/AdminNav';

export default function AnalyticsPage() {
  return (
    <main>
      <AdminNav />
      <section className="container">
        <h1>Aviation Campus Analytics</h1>
        <div className="grid">
          <article className="card"><h3>Total Tickets</h3><p>128</p></article>
          <article className="card"><h3>Avg Resolution Time</h3><p>23.4 hrs</p></article>
          <article className="card"><h3>Active Users</h3><p>1,042</p></article>
          <article className="card"><h3>Emergency Broadcasts</h3><p>2 this month</p></article>
        </div>
      </section>
    </main>
  );
}
