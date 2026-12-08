import { useEffect } from 'react';

/**
 * The admin panel lives on the Laravel backend (Filament) at
 * app.asceta.edu.ng/admin. The old React admin at asceta.edu.ng/admin only
 * read from localStorage and never reached the database, so it is replaced
 * by a redirect to the real panel.
 */
const ADMIN_URL = 'https://app.asceta.edu.ng/admin';

const AdminRedirect = () => {
  useEffect(() => {
    const suffix = window.location.pathname.replace(/^\/admin\/?/, '');
    const target = suffix ? `${ADMIN_URL}/${suffix}${window.location.search}` : ADMIN_URL;
    window.location.replace(target);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="text-center">
        <h1 className="text-lg font-bold text-slate-800 mb-2">Redirecting to the admin panel…</h1>
        <p className="text-sm text-slate-500 mb-6">
          The admin panel has moved to app.asceta.edu.ng
        </p>
        <a
          href={ADMIN_URL}
          className="inline-block bg-asceta-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Open admin panel
        </a>
      </div>
    </div>
  );
};

export default AdminRedirect;
