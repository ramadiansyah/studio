'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';

import { analyzeInstagramPost, State, AnalysisResult } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';

function SubmitButton({ setIsLoading }: { setIsLoading: (isLoading: boolean) => void }) {
  const { pending } = useFormStatus();

  useEffect(() => {
    setIsLoading(pending);
  }, [pending, setIsLoading]);

  return (
    <Button type="submit" disabled={pending} className="w-full shrink-0 sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Analyze Post
        </>
      )}
    </Button>
  );
}

type ImageUrlFormProps = {
  setResult: (result: AnalysisResult | null) => void;
  setIsLoading: (isLoading: boolean) => void;
};

export default function ImageUrlForm({ setResult, setIsLoading }: ImageUrlFormProps) {
  const initialState: State | undefined = undefined;
  const [state, dispatch] = useFormState(analyzeInstagramPost, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const formAction = (formData: FormData) => {
    setResult(null);
    dispatch(formData);
  };
  
  useEffect(() => {
    if (!state) return;

    if (state.message && state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
      setResult(null);
    } else if (state.result) {
      setResult(state.result);
      formRef.current?.reset();
    }
  }, [state, toast, setResult]);

  return (
    <form action={formAction} ref={formRef} className="w-full max-w-2xl space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <Input
          type="url"
          name="imageUrl"
          placeholder="Enter a public image URL from Instagram"
          required
          className="flex-grow"
          aria-label="Image URL"
        />
        <SubmitButton setIsLoading={setIsLoading} />
      </div>
      {state?.message && state.error && (
        <p className="mt-2 text-sm text-destructive">{state.message}</p>
      )}
    </form>
  );
}
