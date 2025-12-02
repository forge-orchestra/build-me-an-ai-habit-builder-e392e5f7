'use client';

import { useState, useEffect } from 'react';
import { LucideIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ErrorBoundary } from 'react-error-boundary';
import { Spinner } from '@/components/Spinner';
import { HeroSection } from '@/components/HeroSection';
import { FeatureShowcase } from '@/components/FeatureShowcase';
import { CommunitySection } from '@/components/CommunitySection';

const Page: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simulate data fetching
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setLoading(false);
      } catch (err) {
        setError(err as Error);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500">An error occurred: {error.message}</div>
      </div>
    );
  }

  return (
    <ErrorBoundary
      FallbackComponent={({ error }) => (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-red-500">An error occurred: {error.message}</div>
        </div>
      )}
    >
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow">
          <div className="container mx-auto px-4 py-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Forge App</h1>
            <button
              onClick={() => router.push('/login')}
              className="text-blue-500 hover:underline"
            >
              Login
            </button>
          </div>
        </header>
        <main>
          <HeroSection />
          <FeatureShowcase />
          <CommunitySection />
        </main>
        <footer className="bg-white shadow mt-8">
          <div className="container mx-auto px-4 py-6 text-center">
            <p className="text-gray-600">&copy; 2023 Forge App. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
};

export default Page;