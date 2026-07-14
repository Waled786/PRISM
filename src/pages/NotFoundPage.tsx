import { Home as HomeIcon, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-display text-[8rem] font-bold leading-none text-text-primary/10 sm:text-[12rem]">
        404
      </p>
      <div className="-mt-8">
        <h1 className="font-display text-h2 font-bold text-text-primary">Page not found</h1>
        <p className="mt-2 max-w-md text-text-secondary">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
      </div>
      <div className="mt-8 flex gap-3">
        <Button to="/" size="lg">
          <HomeIcon className="h-4 w-4" /> Go home
        </Button>
        <Button variant="outline" size="lg" onClick={() => window.history.back()}>
          <ArrowLeft className="h-4 w-4" /> Go back
        </Button>
      </div>
    </div>
  );
}
