'use client';

import { redirect } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Ce fichier redirige la route racine du groupe (dashboard) vers le tableau de bord réel.
 * Cela évite le conflit de route racine (/) avec src/app/page.tsx tout en 
 * fournissant un export valide pour éviter que Turbopack ne panique.
 */
export default function DashboardRootRedirect() {
  useEffect(() => {
    redirect('/dashboard');
  }, []);

  return null;
}
