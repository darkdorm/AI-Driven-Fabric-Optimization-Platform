import { HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface HelpButtonProps {
  page: string;
}

export default function HelpButton({ page }: HelpButtonProps) {
  const restartTutorial = () => {
    const restartFn = (window as any)[`restartTutorial_${page}`];
    if (restartFn) {
      restartFn();
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon" 
          className="btn-modern rounded-full hover-glow fixed bottom-6 right-6 z-40 w-14 h-14 shadow-lg elevation-4"
          title="Help & Tutorial"
        >
          <HelpCircle className="h-6 w-6 text-primary sparkle" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass-card rounded-modern">
        <DropdownMenuItem onClick={restartTutorial} className="cursor-pointer">
          <HelpCircle className="mr-2 h-4 w-4" />
          Restart Tutorial
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer">
          <span className="mr-2">📖</span>
          View Documentation
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer">
          <span className="mr-2">💬</span>
          Contact Support
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
