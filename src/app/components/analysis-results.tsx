'use client';

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Copy, FileText, Hash, Megaphone, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { AnalysisResult } from '@/app/actions';

type AnalysisResultsProps = {
  results: AnalysisResult;
};

export default function AnalysisResults({ results }: AnalysisResultsProps) {
  const { toast } = useToast();

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: `${type} has been copied.`,
    });
  };

  const hashtags = results.hashtagSuggestions
    .split(/[\s\n,]+/)
    .filter(tag => tag.startsWith('#'));

  return (
    <div className="mt-12 grid w-full max-w-6xl gap-8 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <Card className="overflow-hidden shadow-lg transition-all hover:shadow-xl">
          <CardHeader className="flex-row items-start gap-4">
            <ImageIcon className="h-6 w-6 text-accent" />
            <div>
              <CardTitle>Analyzed Image</CardTitle>
              <CardDescription>
                The image submitted for analysis.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border">
              <Image
                src={results.imageUrl}
                alt="Analyzed Instagram Post"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-8 lg:col-span-3">
        <Card className="shadow-lg transition-all hover:shadow-xl">
          <CardHeader className="flex-row items-start gap-4">
            <FileText className="h-6 w-6 text-accent" />
            <div>
              <CardTitle>Image Analysis</CardTitle>
              <CardDescription>
                What our AI detected in the image.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-foreground/90">
              {results.imageAnalysis}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg transition-all hover:shadow-xl">
          <CardHeader className="flex-row items-start gap-4">
            <Hash className="h-6 w-6 text-accent" />
            <div>
              <CardTitle>Hashtag Suggestions</CardTitle>
              <CardDescription>
                Boost your reach with these hashtags.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {hashtags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="cursor-pointer text-sm hover:bg-accent hover:text-accent-foreground" onClick={() => handleCopy(tag, 'Hashtag')}>
                  {tag}
                </Badge>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => handleCopy(hashtags.join(' '), 'Hashtags')}
            >
              <Copy className="mr-2 h-4 w-4" />
              Copy All
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg transition-all hover:shadow-xl">
          <CardHeader className="flex-row items-start gap-4">
            <Megaphone className="h-6 w-6 text-accent" />
            <div>
              <CardTitle>Caption Suggestions</CardTitle>
              <CardDescription>
                Engaging captions for your post.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {results.captions.map((caption, index) => (
              <div key={index} className="relative rounded-md border bg-background/50 p-4 pr-12">
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {caption}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={() => handleCopy(caption, `Caption ${index + 1}`)}
                  >
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy caption</span>
                  </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
