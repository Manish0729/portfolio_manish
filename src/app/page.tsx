'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to entry page on initial load
    router.replace('/entry');
  }, [router]);

  return (
    <div className="relative min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0D0B14' }}>
      <div className="text-white text-xl">Redirecting to entry page...</div>
    </div>
  );
}