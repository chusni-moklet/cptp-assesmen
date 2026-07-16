'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  FileText, 
  Settings, 
  Sparkles, 
  LogOut 
} from 'lucide-react'
import { logout } from '@/app/actions/auth'

export function Sidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === '/admin') {
      return pathname === '/admin'
    }
    return pathname.startsWith(path)
  }

  return (
    <aside className="w-64 bg-white border-r-2 border-[#183D3D]/5 min-h-screen flex flex-col shadow-[10px_0_30px_rgba(0,0,0,0.015)] select-none">
      {/* Brand logo header */}
      <div className="h-16 flex items-center px-6 border-b border-[#183D3D]/5 bg-gradient-to-r from-transparent to-primary/5">
        <div className="w-9 h-9 rounded-xl bg-[#E8F5E9] flex items-center justify-center border border-[#34C759]/20 shadow-sm mr-3">
          <Sparkles className="w-5 h-5 text-[#34C759]" />
        </div>
        <div>
          <span className="font-extrabold text-base text-[#183D3D] tracking-tight">Telkom School</span>
        </div>
      </div>

      {/* Navigation section */}
      <nav className="flex-1 p-4 space-y-1.5">
        <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest px-3 mb-2 opacity-80">Admin</p>
        
        <Link 
          href="/admin" 
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm ${
            isActive('/admin') 
              ? 'bg-[#E8F5E9] text-[#183D3D] font-bold border-2 border-[#34C759]/10 shadow-sm' 
              : 'text-[#64748B] hover:bg-slate-50 font-medium'
          }`}
        >
          <LayoutDashboard className={`w-4.5 h-4.5 ${isActive('/admin') ? 'text-[#34C759]' : ''}`} />
          <span>Dashboard Admin</span>
        </Link>

        <Link 
          href="/admin/students" 
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm ${
            isActive('/admin/students') 
              ? 'bg-[#E8F5E9] text-[#183D3D] font-bold border-2 border-[#34C759]/10 shadow-sm' 
              : 'text-[#64748B] hover:bg-slate-50 font-medium'
          }`}
        >
          <Users className={`w-4.5 h-4.5 ${isActive('/admin/students') ? 'text-[#34C759]' : ''}`} />
          <span>Siswa</span>
        </Link>

        <Link 
          href="/admin/subjects" 
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm ${
            isActive('/admin/subjects') 
              ? 'bg-[#E8F5E9] text-[#183D3D] font-bold border-2 border-[#34C759]/10 shadow-sm' 
              : 'text-[#64748B] hover:bg-slate-50 font-medium'
          }`}
        >
          <BookOpen className={`w-4.5 h-4.5 ${isActive('/admin/subjects') ? 'text-[#34C759]' : ''}`} />
          <span>Mata Pelajaran & CP</span>
        </Link>

        <div className="pt-4 pb-1.5">
          <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest px-3 opacity-80">Guru</p>
        </div>
        
        <Link 
          href="/teacher" 
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm ${
            isActive('/teacher') 
              ? 'bg-[#E8F5E9] text-[#183D3D] font-bold border-2 border-[#34C759]/10 shadow-sm' 
              : 'text-[#64748B] hover:bg-slate-50 font-medium'
          }`}
        >
          <FileText className={`w-4.5 h-4.5 ${isActive('/teacher') ? 'text-[#34C759]' : ''}`} />
          <span>Penilaian</span>
        </Link>

        <div className="pt-4 pb-1.5">
          <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest px-3 opacity-80">Siswa</p>
        </div>
        
        <Link 
          href="/student" 
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm ${
            isActive('/student') 
              ? 'bg-[#E8F5E9] text-[#183D3D] font-bold border-2 border-[#34C759]/10 shadow-sm' 
              : 'text-[#64748B] hover:bg-slate-50 font-medium'
          }`}
        >
          <FileText className={`w-4.5 h-4.5 ${isActive('/student') ? 'text-[#34C759]' : ''}`} />
          <span>Rapor Saya</span>
        </Link>
      </nav>

      {/* Footer Settings & Logout */}
      <div className="p-4 border-t border-[#183D3D]/5 space-y-1.5">
        <div className="flex items-center space-x-3 px-3 py-2 rounded-xl text-sm font-medium text-[#64748B] hover:bg-slate-50 cursor-pointer transition-all duration-200">
          <Settings className="w-4.5 h-4.5" />
          <span>Pengaturan</span>
        </div>
        <form action={logout}>
          <button type="submit" className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-sm font-semibold text-[#FF3B30] hover:bg-red-50 transition-all duration-200 text-left">
            <LogOut className="w-4.5 h-4.5" />
            <span>Keluar</span>
          </button>
        </form>
      </div>
    </aside>
  )
}
