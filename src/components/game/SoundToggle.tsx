import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

type SoundToggleProps = {
  isMuted: boolean;
  onToggle: () => void;
};

export default function SoundToggle({ isMuted, onToggle }: SoundToggleProps) {
  return (
    <Button variant="ghost" size="icon" onClick={onToggle} aria-label="Toggle sound">
      {isMuted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
    </Button>
  );
}
