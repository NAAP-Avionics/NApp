import Link from 'next/link';

export function AdminNav() {
  return (
    <nav className="nav">
      <Link href="/admin/analytics">Analytics</Link>
      <Link href="/admin/tickets">Tickets</Link>
      <Link href="/admin/announcements">Announcements</Link>
      <Link href="/admin/users">Users</Link>
    </nav>
  );
}
