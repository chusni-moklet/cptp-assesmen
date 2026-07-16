import { Bell, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { logout } from '@/app/actions/auth'

export function Header() {
  return (
    <header className="h-16 border-b-2 border-[#183D3D]/5 bg-white flex items-center justify-between px-6 sticky top-0 z-10 select-none">
      <div>
        <h1 className="text-lg font-bold text-[#183D3D] tracking-tight">Penilaian Kompetensi</h1>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 text-[#64748B] hover:text-[#183D3D] transition-colors relative cursor-pointer">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#FF3B30] border-2 border-white rounded-full"></span>
        </Button>

        {/* Profile Card */}
        <div className="flex items-center space-x-3 pl-4 border-l border-[#183D3D]/10">
          <div className="hidden md:block text-right">
            <p className="text-xs font-bold text-[#183D3D] leading-none">Administrator</p>
            <p className="text-[10px] text-[#64748B] font-semibold mt-1">Telkom School</p>
          </div>
          <div className="relative cursor-pointer">
            <div className="w-9 h-9 rounded-xl border border-[#183D3D]/10 bg-[#E3F2FD] flex items-center justify-center shadow-sm">
              <span className="font-bold text-xs text-[#00529C]">AD</span>
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#34C759] border-2 border-white rounded-full"></div>
          </div>
        </div>

        {/* Logout (Header option) */}
        <form action={logout}>
          <Button variant="outline" size="sm" type="submit" className="h-9 rounded-xl border-2 border-slate-100 hover:border-red-100 hover:bg-red-50 text-[#64748B] hover:text-[#FF3B30] font-semibold text-xs transition-colors cursor-pointer gap-2">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Keluar</span>
          </Button>
        </form>
      </div>
    </header>
  )
}
