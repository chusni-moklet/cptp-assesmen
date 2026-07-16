'use client'

import { useState, useEffect } from 'react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { Printer, Loader2, Award, BookOpen, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { getStudents } from '@/app/actions/student'
import { getStudentScores } from '@/app/actions/assessment'
import { createClient } from '@/utils/supabase/client'

export default function StudentDashboard() {
  const [students, setStudents] = useState<any[]>([])
  const [selectedStudentId, setSelectedStudentId] = useState<string>('')
  
  const [scores, setScores] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Initial load: get students
  useEffect(() => {
    async function loadStudents() {
      const allStudents = await getStudents()
      setStudents(allStudents || [])
      if (allStudents && allStudents.length > 0) {
        setSelectedStudentId(allStudents[0].id)
      }
    }
    loadStudents()
  }, [])

  // Load scores when student changes and set up realtime
  useEffect(() => {
    let channel: any;

    async function loadScores() {
      if (!selectedStudentId) return
      setLoading(true)
      
      const studentScores = await getStudentScores(selectedStudentId)
      setScores(studentScores || [])
      setLoading(false)

      const supabase = createClient()
      
      // Subscribe to real-time updates for this student's scores
      channel = supabase.channel('realtime_scores')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'scores', filter: `student_id=eq.${selectedStudentId}` },
          async (payload) => {
            console.log('Real-time score update received!', payload)
            // Re-fetch scores to keep data consistent (e.g. joins with subjects/tps)
            const updatedScores = await getStudentScores(selectedStudentId)
            setScores(updatedScores || [])
          }
        )
        .subscribe()
    }
    
    loadScores()

    return () => {
      if (channel) {
        channel.unsubscribe()
      }
    }
  }, [selectedStudentId])

  // Process data for charts and narratives
  const processedData = () => {
    const subjectsMap: Record<string, { totalScore: number, count: number, name: string, minScore: number, maxScore: number }> = {}
    
    scores.forEach(s => {
      if (!s.subjects) return
      const subId = s.subjects.id
      if (!subjectsMap[subId]) {
        subjectsMap[subId] = { 
          totalScore: 0, 
          count: 0, 
          name: s.subjects.name,
          minScore: 5,
          maxScore: 1
        }
      }
      subjectsMap[subId].totalScore += s.score
      subjectsMap[subId].count += 1
      if (s.score < subjectsMap[subId].minScore) subjectsMap[subId].minScore = s.score
      if (s.score > subjectsMap[subId].maxScore) subjectsMap[subId].maxScore = s.score
    })

    const radarData = Object.keys(subjectsMap).map(key => {
      const { totalScore, count, name } = subjectsMap[key]
      return {
        subject: name,
        score: parseFloat((totalScore / count).toFixed(1)),
        fullMark: 5
      }
    })

    return { radarData, subjectsMap }
  }

  const [selectedClassId, setSelectedClassId] = useState<string>('all')

  const uniqueClasses = Array.from(
    new Map(students.filter(s => s.class_id && s.classes).map(s => [s.class_id, s.classes])).entries()
  ).map(([id, cls]: any) => ({ id, name: cls.name }))

  const filteredStudents = selectedClassId === 'all' 
    ? students 
    : students.filter(s => s.class_id === selectedClassId)

  // Update selected student if the current one is not in the filtered list
  useEffect(() => {
    if (filteredStudents.length > 0 && !filteredStudents.find(s => s.id === selectedStudentId)) {
      setSelectedStudentId(filteredStudents[0].id)
    } else if (filteredStudents.length === 0) {
      setSelectedStudentId('')
    }
  }, [selectedClassId, filteredStudents, selectedStudentId])

  const { radarData, subjectsMap } = processedData()
  const selectedStudent = students.find(s => s.id === selectedStudentId)

  return (
    <div className="space-y-8 font-sans selection:bg-[#E8F5E9] selection:text-[#183D3D]">
      {/* Header and Controls */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-[#183D3D] tracking-tight">Rapor Saya</h2>
          <p className="text-[#64748B] mt-1 text-sm font-medium">Laporan Capaian Hasil Belajar Siswa Semester Ganjil.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Class Filter */}
          <Select value={selectedClassId} onValueChange={(val) => setSelectedClassId(val || '')}>
            <SelectTrigger className="w-[170px] rounded-2xl border-2 border-slate-100 font-semibold text-xs text-[#183D3D] bg-white h-10 cursor-pointer">
              <SelectValue placeholder="Pilih Kelas">
                {selectedClassId === 'all' ? 'Semua Kelas' : uniqueClasses.find((c: any) => c.id === selectedClassId)?.name || 'Pilih Kelas'}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kelas</SelectItem>
              {uniqueClasses.map((cls: any) => (
                <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Student Filter */}
          <Select value={selectedStudentId} onValueChange={(val) => val && setSelectedStudentId(val)}>
            <SelectTrigger className="w-[240px] rounded-2xl border-2 border-slate-100 font-semibold text-xs text-[#183D3D] bg-white h-10 cursor-pointer">
              <SelectValue placeholder="Pilih Siswa (Demo)">
                {selectedStudent ? selectedStudent.name : "Pilih Siswa (Demo)"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {filteredStudents.map(s => (
                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {/* Print Action */}
          <Button 
            onClick={() => window.print()}
            className="h-10 rounded-2xl border-2 border-slate-100 hover:border-[#183D3D]/10 bg-white hover:bg-slate-50 text-[#183D3D] font-bold text-xs px-4 transition-colors cursor-pointer shadow-sm flex items-center gap-2"
          >
            <Printer className="w-4 h-4 text-[#64748B]" />
            Cetak Rapor
          </Button>
        </div>
      </div>
      
      {loading ? (
        <div className="flex h-[400px] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#34C759]" />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          
          {/* RADAR COMPETENCY CHART */}
          <section className="clay-card p-6 md:p-8 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-[#183D3D]">Radar Kompetensi</h3>
              <p className="text-xs text-[#64748B] font-medium mt-1">Visualisasi pencapaian rata-rata kompetensi per mata pelajaran.</p>
            </div>

            {radarData.length === 0 ? (
              <div className="h-[360px] flex items-center justify-center text-[#64748B] font-semibold text-sm">
                Belum ada data nilai yang dimasukkan untuk siswa ini.
              </div>
            ) : (
              <div className="h-[360px] w-full flex items-center justify-center bg-slate-50/20 rounded-2xl border border-slate-100/50 p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#E2E8F0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#183D3D', fontSize: 11, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 5]} tickCount={6} tick={{ fill: '#64748B', fontSize: 10 }} />
                    <Radar 
                      name="Skor" 
                      dataKey="score" 
                      stroke="#34C759" 
                      fill="#34C759" 
                      fillOpacity={0.35} 
                      strokeWidth={2.5}
                    />
                    <Tooltip contentStyle={{ borderRadius: '16px', border: '2px solid rgba(24,61,61,0.06)', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', fontFamily: 'sans-serif' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>

          {/* SUMMARY & NARRATIVE CARDS */}
          <section className="clay-card p-6 md:p-8 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-[#183D3D]">Ringkasan & Narasi</h3>
              <p className="text-xs text-[#64748B] font-medium mt-1">Deskripsi capaian pembelajaran yang diinput langsung oleh guru.</p>
            </div>

            <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
              {Object.keys(subjectsMap).length === 0 ? (
                <div className="text-center py-12 text-[#64748B] font-semibold text-sm">
                  Belum ada laporan narasi tersedia.
                </div>
              ) : (
                Object.values(subjectsMap).map(subj => {
                  let containerStyle = "bg-[#E8F5E9]/50 border-[#34C759]/10"
                  let iconBg = "bg-[#E8F5E9]"
                  let iconColor = "text-[#34C759]"
                  let badgeLabel = "Sangat Baik"
                  let text = `Siswa sangat menguasai materi ${subj.name} dan mampu menerapkannya dengan sangat baik.`
                  let IconComp = Award

                  const avg = subj.totalScore / subj.count
                  
                  if (avg >= 4) {
                    // Very Good
                    containerStyle = "bg-[#E8F5E9]/40 border-[#34C759]/10"
                    iconBg = "bg-[#E8F5E9]"
                    iconColor = "text-[#34C759]"
                    badgeLabel = "Sangat Baik"
                    text = `Siswa sangat menguasai seluruh tujuan pembelajaran pada materi ${subj.name} dan menunjukkan performa yang sangat baik.`
                    IconComp = Award
                  } else if (avg >= 3) {
                    // Adequate
                    containerStyle = "bg-[#FFF9E6]/50 border-amber-200/40"
                    iconBg = "bg-[#FFF9E6]"
                    iconColor = "text-amber-600"
                    badgeLabel = "Berkembang"
                    text = `Siswa menunjukkan pemahaman yang cukup dalam materi ${subj.name}, namun perlu ditingkatkan kembali pada beberapa tujuan pembelajaran.`
                    IconComp = BookOpen
                  } else {
                    // Needs Intervention
                    containerStyle = "bg-[#FEF2F2]/60 border-red-100"
                    iconBg = "bg-[#FEF2F2]"
                    iconColor = "text-[#FF3B30]"
                    badgeLabel = "Perlu Bimbingan"
                    text = `Siswa memerlukan intervensi khusus dan pendampingan lebih lanjut pada materi ${subj.name} agar mencapai target kelulusan minimal.`
                    IconComp = AlertCircle
                  }
                  
                  return (
                    <div 
                      key={subj.name} 
                      className={`p-5 border-2 rounded-2xl flex gap-4 transition-all duration-200 hover:scale-[1.01] ${containerStyle}`}
                    >
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
                        <IconComp className={`w-5.5 h-5.5 ${iconColor}`} />
                      </div>
                      
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h4 className="font-bold text-sm text-[#183D3D]">{subj.name}</h4>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                            avg >= 4 ? 'bg-[#34C759]/10 border-[#34C759]/20 text-[#34C759]' :
                            avg >= 3 ? 'bg-amber-100/40 border-amber-200/50 text-amber-600' :
                            'bg-[#FF3B30]/10 border-[#FF3B30]/20 text-[#FF3B30]'
                          }`}>
                            {badgeLabel}
                          </span>
                        </div>
                        <p className="text-xs text-[#64748B] font-medium leading-relaxed">
                          {text}
                        </p>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
