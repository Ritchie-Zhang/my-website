import { ThemeToggle } from '../Hero/ThemeToggle'

const navLinks = [
  { href: '#hero', label: '首页' },
  { href: '#about', label: '关于我' },
  { href: '#projects', label: '项目' },
  { href: '#contact', label: '联系我' },
]

export function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-16 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-700/50"
      role="navigation"
      aria-label="主导航"
    >
      <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
        {/* Brand - Left side */}
        <a
          href="#hero"
          className="text-xl font-bold"
          style={{ color: 'var(--text-primary)' }}
        >
          Ritchie
        </a>

        {/* Navigation links - Right side */}
        <div className="flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-base font-medium transition-colors hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded px-2 py-1"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Theme toggle */}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
