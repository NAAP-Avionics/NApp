import { AdminNav } from '@/components/AdminNav';

export default function AnnouncementsPage() {
  return (
    <main>
      <AdminNav />
      <section className="container">
        <h1>Announcement Composer</h1>
        <div className="card">
          <p>Post Academic, Events, Emergency, or Aviation Training Updates.</p>
        </div>
      </section>
    </main>
  );
}
