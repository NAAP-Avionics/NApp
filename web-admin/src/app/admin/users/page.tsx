import { AdminNav } from '@/components/AdminNav';

export default function UsersPage() {
  return (
    <main>
      <AdminNav />
      <section className="container">
        <h1>User & Department Management</h1>
        <div className="card">
          <p>Admins can assign departments and manage role-based access.</p>
        </div>
      </section>
    </main>
  );
}
