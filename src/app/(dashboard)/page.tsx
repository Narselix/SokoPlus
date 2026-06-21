'use client';

import { redirect } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Ce fichier est neutralisé par une redirection pour éviter le conflit 
 * de route racine (/) avec src/app/page.tsx sur Vercel, 
 * tout en fournissant un export valide pour éviter que Turbopack ne panique.
 */
export default function NeutralizedRootPage() {
  useEffect(() => {
    redirect('/dashboard');
  }, []);

  return null;
}
