import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Home, Briefcase, User, Zap, Mail, FileText } from 'lucide-react';
import { projects } from '@/content/projects';
import { navLinks } from '@/content/navLinks';















const iconMap = {
  '/': <Home size={16} />,
  '/work': <Briefcase size={16} />,
  '/about': <User size={16} />,
  '/skills': <Zap size={16} />,
  '/contact': <Mail size={16} />
};

export function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const items = [
  ...navLinks.map((link) => ({
    id: link.path,
    label: link.label,
    path: link.path,
    icon: iconMap[link.path] || <FileText size={16} />,
    category: 'Pages'
  })),
  ...projects.map((project) => ({
    id: project.slug,
    label: project.title,
    description: project.subtitle,
    path: `/work/${project.slug}`,
    icon: <FileText size={16} />,
    category: 'Projects'
  }))];


  const filteredItems = query ?
  items.filter(
    (item) =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.description?.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  ) :
  items;

  const groupedItems = filteredItems.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  const flatItems = Object.values(groupedItems).flat();

  const handleSelect = useCallback(
    (item) => {
      navigate(item.path);
      onClose();
      setQuery('');
      setSelectedIndex(0);
    },
    [navigate, onClose]
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % flatItems.length);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
          break;
        case 'Enter':
          e.preventDefault();
          if (flatItems[selectedIndex]) {
            handleSelect(flatItems[selectedIndex]);
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          setQuery('');
          setSelectedIndex(0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, flatItems, selectedIndex, handleSelect, onClose]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Global Ctrl+K / Cmd+K
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen &&
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh]"
        onClick={onClose}>
        
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg mx-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-xl)] shadow-2xl shadow-black/40 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label="Command palette">
          
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 border-b border-[var(--color-border)]">
              <Search size={16} className="text-[var(--color-text-tertiary)] shrink-0" />
              <input
              type="text"
              placeholder="Search pages and projects..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full py-4 bg-transparent text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] outline-none"
              autoFocus />
            
              <kbd className="hidden sm:flex items-center px-1.5 py-0.5 text-[10px] text-[var(--color-text-tertiary)] border border-[var(--color-border)] rounded shrink-0">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[300px] overflow-y-auto p-2" role="listbox">
              {Object.entries(groupedItems).map(([category, categoryItems]) =>
            <div key={category}>
                  <div className="px-3 py-2 text-xs font-medium text-[var(--color-text-tertiary)] uppercase tracking-wider">
                    {category}
                  </div>
                  {categoryItems.map((item) => {
                const globalIndex = flatItems.indexOf(item);
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(globalIndex)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-left transition-colors ${
                    globalIndex === selectedIndex ?
                    'bg-[var(--color-accent-muted)] text-[var(--color-accent)]' :
                    'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'}`
                    }
                    role="option"
                    aria-selected={globalIndex === selectedIndex}>
                    
                        <span className="shrink-0">{item.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{item.label}</div>
                          {item.description &&
                      <div className="text-xs text-[var(--color-text-tertiary)] truncate">
                              {item.description}
                            </div>
                      }
                        </div>
                        {globalIndex === selectedIndex &&
                    <ArrowRight size={14} strokeWidth={1.5} className="shrink-0 opacity-50" />
                    }
                      </button>);

              })}
                </div>
            )}
              {flatItems.length === 0 &&
            <div className="px-3 py-8 text-center text-sm text-[var(--color-text-tertiary)]">
                  No results found for "{query}"
                </div>
            }
            </div>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}