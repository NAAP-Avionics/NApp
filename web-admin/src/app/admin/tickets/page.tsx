import { AdminNav } from '@/components/AdminNav';

export default function TicketsPage() {
  return (
    <main>
      <AdminNav />
      <section className="container">
        <h1>Ticket Management</h1>
        <div className="card">
          <p>Queue with assign-to-department and status workflow: Submitted → In Review → Resolved.</p>
        </div>
      </section>
    </main>
  );
}
