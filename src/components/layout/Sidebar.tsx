import Link from 'next/link'
import { LayoutDashboard, Users, BookOpen, FileText, Settings, GraduationCap } from 'lucide-react'

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-white/10 bg-card/60 backdrop-blur-xl min-h-screen flex flex-col shadow-[4px_0_24px_rgba(0,51,102,0.05)] dark:shadow-[4px_0_24px_rgba(0,51,102,0.2)]">
      <div className="h-16 flex items-center px-6 border-b border-white/10 bg-gradient-to-r from-transparent to-primary/5">
        <GraduationCap className="w-6 h-6 text-primary mr-2 drop-shadow-[0_0_8px_rgba(227,41,52,0.8)]" />
        <span className="font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Telkom School</span>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <Link href="/admin" className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 group text-sm font-medium">
          <LayoutDashboard className="w-4 h-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(227,41,52,0.8)] transition-all" />
          <span>Dashboard Admin</span>
        </Link>
        <Link href="/admin/students" className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 group text-sm font-medium">
          <Users className="w-4 h-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(227,41,52,0.8)] transition-all" />
          <span>Siswa</span>
        </Link>
        <Link href="/admin/subjects" className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300 group text-sm font-medium">
          <BookOpen className="w-4 h-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(227,41,52,0.8)] transition-all" />
          <span>Mata Pelajaran & CP</span>
        </Link>
        <div className="pt-4 pb-2">
          <p className="text-[10px] font-bold text-accent uppercase tracking-widest px-3 opacity-80">Guru</p>
        </div>
        <Link href="/teacher" className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent/10 hover:text-accent transition-all duration-300 group text-sm font-medium">
          <FileText className="w-4 h-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(0,82,156,0.8)] transition-all" />
          <span>Penilaian</span>
        </Link>
        <div className="pt-4 pb-2">
          <p className="text-[10px] font-bold text-accent uppercase tracking-widest px-3 opacity-80">Siswa</p>
        </div>
        <Link href="/student" className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent/10 hover:text-accent transition-all duration-300 group text-sm font-medium">
          <FileText className="w-4 h-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(0,82,156,0.8)] transition-all" />
          <span>Rapor Saya</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-white/10">
        <Link href="/settings" className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-muted text-sm font-medium transition-all group hover:text-foreground">
          <Settings className="w-4 h-4 group-hover:rotate-90 transition-all duration-500" />
          <span>Pengaturan</span>
        </Link>
      </div>
    </aside>
  )
}
