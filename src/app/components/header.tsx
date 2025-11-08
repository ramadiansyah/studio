import { MessageSquareShare } from 'lucide-react';

export default function Header() {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4">
        <MessageSquareShare className="h-10 w-10 text-primary" />
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          InstaInsight
        </h1>
      </div>
      <p className="mt-4 text-lg text-muted-foreground">
        Get AI-powered analysis, hashtags, and captions for your Instagram posts.
      </p>
    </header>
  );
}
