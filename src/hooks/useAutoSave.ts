import { useState, useEffect, useRef } from 'react';
import { toast } from 'react-hot-toast';

export function useAutoSave<T>(initialValue: T, delay: number = 2000, onSave?: (value: T) => void) {
  const [value, setValue] = useState<T>(initialValue);
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  
  // We use a ref to track if this is the first render to avoid saving the initial value immediately
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setStatus('saving');
    
    const handler = setTimeout(() => {
      // Simulate API call
      if (onSave) {
        onSave(value);
      }
      setStatus('saved');
      toast.success('Changes saved successfully', { id: 'autosave-toast' });
      
      // Reset status back to idle after a few seconds
      setTimeout(() => setStatus('idle'), 3000);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay, onSave]);

  return { value, setValue, status };
}
