// components/navigation/navigation-controls.tsx
import { Play, Pause, SkipForward, StopCircle, Volume2, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationControlsProps {
  isNavigating: boolean;
  onStart: () => void;
  onPause: () => void;
  onSkip: () => void;
  onComplete?: () => void;
  canSkip: boolean;
}

export function NavigationControls({
  isNavigating,
  onStart,
  onPause,
  onSkip,
  onComplete,
  canSkip,
}: NavigationControlsProps) {
  return (
    <div className="flex flex-col gap-2">
      {/* Main Controls */}
      <div className="flex gap-2">
        {isNavigating ? (
          <Button
            onClick={onPause}
            size="lg"
            className="bg-red-500 hover:bg-red-600 text-white rounded-full w-14 h-14 p-0 shadow-lg"
          >
            <Pause className="w-6 h-6" />
          </Button>
        ) : (
          <Button
            onClick={onStart}
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 p-0 shadow-lg"
          >
            <Play className="w-6 h-6" />
          </Button>
        )}

        {canSkip && (
          <Button
            onClick={onSkip}
            size="lg"
            variant="outline"
            className="bg-white/90 backdrop-blur-sm border-gray-300 rounded-full w-14 h-14 p-0 shadow-lg"
          >
            <SkipForward className="w-6 h-6" />
          </Button>
        )}
      </div>

      {/* Secondary Controls */}
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          className="bg-white/90 backdrop-blur-sm border-gray-300 rounded-full w-10 h-10 p-0"
        >
          <Volume2 className="w-4 h-4" />
        </Button>
        
        <Button
          size="sm"
          variant="outline"
          className="bg-white/90 backdrop-blur-sm border-gray-300 rounded-full w-10 h-10 p-0"
        >
          <Maximize2 className="w-4 h-4" />
        </Button>

        {onComplete && (
          <Button
            onClick={onComplete}
            size="sm"
            variant="outline"
            className="bg-white/90 backdrop-blur-sm border-red-300 text-red-600 rounded-full w-10 h-10 p-0 hover:bg-red-50"
          >
            <StopCircle className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}