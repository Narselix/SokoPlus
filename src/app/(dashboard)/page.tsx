'use client';

import { redirect } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Cette page effectue une redirection pour éviter le conflit de route racine (/) 
 * avec src/app/page.tsx tout en fournissant un export valide pour satisfaire Turbopack.
 */
export default function DashboardRootRedirect() {
  useEffect(() => {
    redirect('/dashboard');
  }, []);

  return null;
}