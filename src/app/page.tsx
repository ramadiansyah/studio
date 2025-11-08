'use client';

import { useState } from 'react';
import Header from '@/app/components/header';
import ImageUrlForm from '@/app/components/image-url-form';
import AnalysisResults from '@/app/components/analysis-results';
import type { AnalysisResult } from '@/app/actions';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <Header />
      <div className="mt-8 w-full max-w-2xl">
        <ImageUrlForm
          setResult={setResult}
          setIsLoading={setIsLoading}
        />
      </div>
      
      <div className="mt-12 w-full">
        {isLoading && (
          <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground animate-in fade-in-50 duration-500">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-lg">Our AI is analyzing your image...</p>
            <p>This may take a moment.</p>
          </div>
        )}
        {result && !isLoading && (
          <div className="w-full animate-in fade-in-50 slide-in-from-bottom-10 duration-500">
             <AnalysisResults results={result} />
          </div>
        )}
      </div>
    </main>
  );
}
