'use client';

export const menuItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
  { id: 'blog', label: 'Build in Public' },
] as const;

export type MenuItemId = (typeof menuItems)[number]['id'];

interface HeaderProps {
  activeItem: MenuItemId;
  onItemSelect: (item: MenuItemId) => void;
}

export const Header = ({ activeItem, onItemSelect }: HeaderProps) => {

  return (
    <header className="absolute -right-4 -top-8 z-10 flex w-[calc(100%+1rem)] justify-end sm:-right-6 sm:w-[calc(100%+1.5rem)] md:-right-8 md:-top-1 md:w-[calc(100%+2rem)]">
      <nav
        className="flex h-14 w-fit max-w-full items-center justify-between gap-3 overflow-x-auto rounded-bl-2xl rounded-tr-3xl border border-b border-l border-r-0 border-t-0 border-white/10 bg-[#242424] px-4 sm:justify-end sm:gap-8 sm:px-8 lg:gap-10"
        aria-label="Primary navigation"
      >
        {menuItems.map((item) => {
          const isActive = activeItem === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onItemSelect(item.id)}
              className={`shrink-0 text-xs font-medium transition-colors duration-300 sm:text-sm ${
                isActive ? 'text-primary' : 'text-white/75 hover:text-white'
              }`}
              aria-pressed={isActive}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
