import { Link, useLocation } from 'react-router-dom';
import { FileText, Upload, History, BarChart3, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onUploadClick?: () => void;
}

export function Header({ onUploadClick }: HeaderProps) {
  const location = useLocation();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-evaluation-commercialization flex items-center justify-center">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="font-bold text-foreground text-lg leading-tight group-hover:text-primary transition-colors">
            AI Document Evaluator
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          <NavItem to="/" icon={Upload} label="Upload" active={location.pathname === '/'} />
          <NavItem to="/history" icon={History} label="History" active={location.pathname === '/history'} />
          <NavItem to="/stats" icon={BarChart3} label="Statistics" active={location.pathname === '/stats'} />
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {location.pathname !== '/' && (
            <button
              onClick={onUploadClick}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">New Evaluation</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

interface NavItemProps {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
}

function NavItem({ to, icon: Icon, label, active }: NavItemProps) {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
        active 
          ? "bg-accent text-accent-foreground" 
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
      )}
    >
      <Icon className="w-4 h-4" />
      {label}
    </Link>
  );
}
