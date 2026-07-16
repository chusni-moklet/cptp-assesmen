import Link from 'next/link'
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  Settings, 
  TrendingUp, 
  CloudSun, 
  Sparkles, 
  ChevronRight, 
  FileSpreadsheet 
} from 'lucide-react'
import { getStudents, getClasses } from '@/app/actions/student'
import { getSubjects } from '@/app/actions/subject'

export default async function AdminDashboard() {
  const students = await getStudents()
  const classes = await getClasses()
  const subjects = await getSubjects()

  const studentCount = students?.length || 0
  const classCount = classes?.length || 0
  const subjectCount = subjects?.length || 0

  // Progress ring variables for Admin
  const percentage = 100
  const strokeWidth = 8
  const radius = 40
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="space-y-8 font-sans selection:bg-[#E8F5E9] selection:text-[#183D3D]">
      
      {/* HEADER SECTION */}
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-[#183D3D] tracking-tight">Ringkasan Admin</h2>
          <p className="text-[#64748B] mt-1 text-sm font-medium">Kelola data siswa, guru, dan kurikulum pembelajaran.</p>
        </div>
      </header>

      {/* BENTO GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left/Middle Column (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* HERO BANNER CARD */}
          <section className="clay-card clay-card-hover p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#E3F2FD] rounded-full opacity-50 blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#F3E8FF] rounded-full opacity-50 blur-2xl pointer-events-none"></div>

            <div className="flex-1 space-y-4 text-center md:text-left z-10">
              <div className="inline-block bg-[#E8F5E9] text-[#34C759] text-xs px-3.5 py-1.5 rounded-full font-bold border border-[#34C759]/10">
                Pusat Kendali Akademik
              </div>
              <h3 className="text-2xl font-bold text-[#183D3D] leading-tight">
                Integrasi Kurikulum Aktif
              </h3>
              <p className="text-[#64748B] text-sm leading-relaxed max-w-md">
                Fase A sampai F pada Kurikulum Merdeka telah disinkronkan. Semua data siswa terdistribusi di rombongan belajar secara otomatis.
              </p>
              <div className="pt-2">
                <span className="text-[#183D3D] font-bold text-sm bg-slate-50 border border-slate-100 rounded-xl px-3 py-1.5">
                  ✅ Sinkronisasi Database Berhasil
                </span>
              </div>
            </div>

            {/* Circular Progress Ring */}
            <div className="flex items-center justify-center relative flex-shrink-0 z-10 bg-slate-50/50 p-4 rounded-3xl border border-slate-100/50">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r={radius}
                    className="text-slate-100"
                    strokeWidth={strokeWidth}
                    stroke="currentColor"
                    fill="transparent"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r={radius}
                    className="text-[#34C759]"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-[#183D3D]">100%</span>
                  <span className="text-[9px] text-[#34C759] font-bold uppercase tracking-wider">Aktif</span>
                </div>
              </div>
              
              {/* Decorative objects */}
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-lg bg-[#F3E8FF] border-2 border-purple-200 transform rotate-12 flex items-center justify-center shadow-sm">
                <span className="text-xs">📚</span>
              </div>
            </div>
          </section>

          {/* 3 METRIC CARDS (Claymorphic Style) */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Subjects Metric */}
            <div className="clay-card clay-card-hover p-6 bg-gradient-to-br from-white to-[#E3F2FD]/20 flex flex-col justify-between h-40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Mata Pelajaran</span>
                <div className="w-10 h-10 rounded-xl bg-[#E3F2FD] border border-blue-200 flex items-center justify-center shadow-sm">
                  <BookOpen className="w-5 h-5 text-[#00529C]" />
                </div>
              </div>
              <div>
                <span className="text-4xl font-extrabold text-[#183D3D]">{subjectCount}</span>
                <p className="text-[10px] text-[#00529C] font-semibold mt-1">CP & TP Kurikulum Terpasang</p>
              </div>
            </div>

            {/* Classes Metric */}
            <div className="clay-card clay-card-hover p-6 bg-gradient-to-br from-white to-[#F3E8FF]/20 flex flex-col justify-between h-40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Kelas Aktif</span>
                <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] border border-purple-200 flex items-center justify-center shadow-sm">
                  <GraduationCap className="w-5 h-5 text-[#8B5CF6]" />
                </div>
              </div>
              <div>
                <span className="text-4xl font-extrabold text-[#183D3D]">{classCount}</span>
                <p className="text-[10px] text-[#8B5CF6] font-semibold mt-1">Rombongan Belajar Sekolah</p>
              </div>
            </div>

            {/* Students Metric */}
            <div className="clay-card clay-card-hover p-6 bg-gradient-to-br from-white to-[#E8F5E9]/20 flex flex-col justify-between h-40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Total Siswa</span>
                <div className="w-10 h-10 rounded-xl bg-[#E8F5E9] border border-green-200 flex items-center justify-center shadow-sm">
                  <Users className="w-5 h-5 text-[#34C759]" />
                </div>
              </div>
              <div>
                <span className="text-4xl font-extrabold text-[#183D3D]">{studentCount}</span>
                <p className="text-[10px] text-[#34C759] font-semibold mt-1">Siswa Terdaftar Aktif</p>
              </div>
            </div>
          </section>

          {/* QUICK ACTIONS BENTO ROW */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link 
              href="/admin/students"
              className="clay-button-action p-4 flex flex-col items-center text-center justify-center space-y-2 hover:scale-[1.03] duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] flex items-center justify-center border-2 border-[#34C759]/20 shadow-sm group-hover:scale-110 duration-200">
                <Users className="w-6 h-6 text-[#34C759]" />
              </div>
              <span className="text-xs font-bold text-[#183D3D]">Kelola Siswa</span>
            </Link>

            <Link 
              href="/admin/subjects"
              className="clay-button-action p-4 flex flex-col items-center text-center justify-center space-y-2 hover:scale-[1.03] duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#E3F2FD] flex items-center justify-center border-2 border-blue-200 shadow-sm group-hover:scale-110 duration-200">
                <BookOpen className="w-6 h-6 text-[#00529C]" />
              </div>
              <span className="text-xs font-bold text-[#183D3D]">Kelola Mapel</span>
            </Link>

            <Link 
              href="/student"
              className="clay-button-action p-4 flex flex-col items-center text-center justify-center space-y-2 hover:scale-[1.03] duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center border-2 border-amber-200 shadow-sm group-hover:scale-110 duration-200">
                <TrendingUp className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-xs font-bold text-[#183D3D]">Statistik Rapor</span>
            </Link>

            <div 
              className="clay-button-action p-4 flex flex-col items-center text-center justify-center space-y-2 hover:scale-[1.03] duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center border-2 border-red-200 shadow-sm group-hover:scale-110 duration-200">
                <Settings className="w-6 h-6 text-red-500" />
              </div>
              <span className="text-xs font-bold text-[#183D3D]">Pengaturan</span>
            </div>
          </section>

        </div>

        {/* Right/Sidebar Column (Widgets) */}
        <div className="space-y-6">
          
          {/* WEATHER WIDGET */}
          <section className="clay-card clay-card-hover p-6 flex items-center justify-between gap-4 relative overflow-hidden bg-gradient-to-br from-white to-[#E3F2FD]/30">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Cuaca Hari Ini</span>
              <h4 className="font-bold text-2xl text-[#183D3D] mt-1">26°C</h4>
              <p className="text-xs font-semibold text-[#00529C]">Cerah Berawan, Malang</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-[#E3F2FD] border-2 border-blue-100 flex items-center justify-center shadow-sm">
              <CloudSun className="w-8 h-8 text-[#00529C]" />
            </div>
          </section>

          {/* MOTIVATIONAL QUOTE CARD */}
          <section className="clay-card clay-card-hover p-6 bg-[#183D3D] text-white flex flex-col justify-between gap-6 relative overflow-hidden border-2 border-[#183D3D] shadow-[0_12px_36px_rgba(24,61,61,0.15)]">
            <div className="absolute -top-16 -right-16 w-36 h-36 bg-white/5 rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-white/5 rounded-full pointer-events-none"></div>

            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#E8F5E9]" />
            </div>
            
            <blockquote className="space-y-2 z-10">
              <p className="font-bold text-base leading-relaxed italic">
                "Setiap nilai yang jujur membangun masa depan yang mujur."
              </p>
              <cite className="block text-xs font-semibold text-[#E8F5E9]/70 not-italic mt-2">
                — Motivasi Guru
              </cite>
            </blockquote>
          </section>

          {/* DATABASE METADATA CARD */}
          <section className="clay-card p-6 bg-gradient-to-br from-white to-[#F3E8FF]/20 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#34C759]"></div>
              <span className="text-xs font-bold text-[#183D3D]">Status Server Supabase</span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Semua database relasional dienkripsi dan diproteksi dengan kebijakan tingkat baris (RLS) secara penuh.
            </p>
            <div className="pt-2">
              <span className="text-[10px] text-[#64748B] font-bold uppercase bg-slate-50 border border-slate-100 px-2 py-1 rounded-md">
                Port 54321 • Live Connect
              </span>
            </div>
          </section>

        </div>

      </div>

    </div>
  )
}
