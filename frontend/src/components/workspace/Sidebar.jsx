
import { NavLink } from 'react-router-dom'
import {
  BookOpen,
  Compass,
  FolderOpen,
  History,
  Library,
  Settings,
  Sparkles,
} from 'lucide-react'

const navigation = [
  {
    label: 'Overview',
    path: '/workspace',
    icon: BookOpen,
    end: true,
  },
  {
    label: 'Discover',
    path: '/workspace/discover',
    icon: Compass,
  },
  {
    label: 'My Library',
    path: '/workspace/library',
    icon: Library,
  },
  {
    label: 'Recent',
    path: '/workspace/recent',
    icon: History,
  },
  {
    label: 'ZERA',
    path: '/workspace/zera',
    icon: Sparkles,
  },
]

const navLinkClass = ({ isActive }) =>
  `group flex w-full items-center gap-3 border-l-2 px-3 py-3 text-sm transition-colors ${
    isActive
      ? 'border-[#7555D9] bg-[#EAF0E9] font-medium text-[#20342E]'
      : 'border-transparent text-[#53645A] hover:border-[#B8D7C5] hover:bg-[#EAF0E9] hover:text-[#20342E]'
  }`

export default function Sidebar() {
  return (
    <aside className="hidden w-[250px] shrink-0 border-r border-[#D7E0D8] bg-[#F3F5EF] px-5 py-6 md:flex md:flex-col">

      {/* BRAND */}
      <div className="flex items-center gap-2.5 px-2">
        <img
          src="/moudel-favicon.png"
          alt="Moudel AI logo"
          className="h-9 w-9 shrink-0 object-contain"
        />

        <span className="font-serif text-xl tracking-tight text-[#20342E]">
          Moudel <span className="text-[#7555D9]">AI</span>
        </span>
      </div>

      {/* MAIN NAVIGATION */}
      <div className="mt-12">
        <p className="mb-4 px-3 text-xs font-medium text-[#718077]">
          Workspace
        </p>

        <nav className="space-y-1" aria-label="Main navigation">
          {navigation.map(({ label, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={navLinkClass}
            >
              <Icon
                size={17}
                strokeWidth={1.7}
                className="shrink-0 text-current"
              />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* COLLECTIONS */}
      <div className="mt-10 border-t border-[#D7E0D8] pt-6">
        <p className="px-3 text-xs font-medium text-[#718077]">
          Collections
        </p>

        <NavLink
          to="/workspace/collections"
          className={({ isActive }) =>
            `mt-4 flex items-center gap-3 border-l-2 px-3 py-2.5 text-sm transition-colors ${
              isActive
                ? 'border-[#7555D9] bg-[#EAF0E9] font-medium text-[#20342E]'
                : 'border-transparent text-[#53645A] hover:border-[#B8D7C5] hover:bg-[#EAF0E9] hover:text-[#20342E]'
            }`
          }
        >
          <FolderOpen size={16} strokeWidth={1.7} />
          All collections
        </NavLink>

        <p className="px-3 pt-3 text-xs leading-5 text-[#718077]">
          Your research collections will appear here.
        </p>
      </div>

      {/* BOTTOM NAVIGATION */}
      <div className="mt-auto border-t border-[#D7E0D8] pt-5">
        <NavLink
          to="/workspace/settings"
          className={navLinkClass}
        >
          <Settings size={17} strokeWidth={1.7} />
          Settings
        </NavLink>
      </div>
    </aside>
  )
}
