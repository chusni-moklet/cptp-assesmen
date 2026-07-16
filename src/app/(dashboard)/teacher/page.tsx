'use client'

import { useState, useEffect } from 'react'
import { getClasses, getStudents } from '@/app/actions/student'
import { getSubjects } from '@/app/actions/subject'
import { getScores, saveScore } from '@/app/actions/assessment'
import { Loader2, Check, ChevronDown } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function TeacherDashboard() {
  const [classes, setClasses] = useState<any[]>([])
  const [subjects, setSubjects] = useState<any[]>([])
  
  const [selectedClassId, setSelectedClassId] = useState<string>('')
  const [selectedSubjectName, setSelectedSubjectName] = useState<string>('')
  
  const [students, setStudents] = useState<any[]>([])
  const [tpContents, setTpContents] = useState<any[]>([])
  const [cpNarrations, setCpNarrations] = useState<string[]>([])
  const [cpCollapsed, setCpCollapsed] = useState(true)
  const [scores, setScores] = useState<Record<string, string>>({})
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showToast, setShowToast] = useState(false)

  // Fetch initial dropdown data
  useEffect(() => {
    async function loadInitialData() {
      const [fetchedClasses, fetchedSubjects] = await Promise.all([
        getClasses(),
        getSubjects()
      ])
      setClasses(fetchedClasses || [])
      setSubjects(fetchedSubjects || [])
      
      setSelectedClassId('all') // Default to 'all' as shown in the screenshot
      
      if (fetchedSubjects && fetchedSubjects.length > 0) {
        setSelectedSubjectName(fetchedSubjects[0].name)
      }
      
      setLoading(false)
    }
    loadInitialData()
  }, [])

  // Fetch students, TPs, and scores when class/subject changes
  useEffect(() => {
    async function loadAssessmentData() {
      if (!selectedClassId || !selectedSubjectName) return
      setLoading(true)
      
      // Find all subjects matching the selected name
      const matchingSubjects = subjects.filter(s => s.name === selectedSubjectName)
      const matchingSubjectIds = matchingSubjects.map(s => s.id)
      
      const [allStudents, fetchedScores] = await Promise.all([
        getStudents(),
        getScores(matchingSubjectIds, selectedClassId)
      ])
      
      // Filter students by class
      const classStudents = selectedClassId === 'all' 
        ? allStudents || []
        : (allStudents || []).filter(s => s.class_id === selectedClassId)
      setStudents(classStudents)
      
      // Gather all TPs from matching subjects
      let tps: any[] = []
      let cpTexts: string[] = []
      
      matchingSubjects.forEach(s => {
        if (s.cp_contents && s.cp_contents.length > 0) {
          s.cp_contents.forEach((cp: any) => {
            if (cp.text_narration) {
              cpTexts.push(`${cp.element || 'CP'}: ${cp.text_narration}`)
            }
            if (cp.tp_contents) {
              cp.tp_contents.forEach((tp: any) => {
                tps.push({
                  ...tp,
                  subject_id: s.id // associate real subject_id
                })
              })
            }
          })
        }
      })
      
      setTpContents(tps)
      setCpNarrations(cpTexts)
      
      // Map scores to dictionary
      const scoresDict: Record<string, string> = {}
      if (fetchedScores) {
        fetchedScores.forEach(s => {
          scoresDict[`${s.student_id}-${s.tp_id}`] = String(s.score)
        })
      }
      setScores(scoresDict)
      setLoading(false)
    }
    
    if (subjects.length > 0) {
      loadAssessmentData()
    }
  }, [selectedClassId, selectedSubjectName, subjects])

  const handleScoreChange = async (studentId: string, tpId: string, tpSubjectId: string, value: string) => {
    // Optimistic update
    setScores(prev => ({
      ...prev,
      [`${studentId}-${tpId}`]: value
    }))
    
    try {
      await saveScore(studentId, tpId, tpSubjectId, parseInt(value))
    } catch (error) {
      console.error("Failed to save score:", error)
      alert("Gagal menyimpan nilai")
    }
  }

  // Soft claymorphic select triggers based on score
  const getScoreBadgeColor = (score: string) => {
    switch(score) {
      case '1': return 'bg-[#FEF2F2] border-red-200/50 text-[#FF3B30] font-bold'
      case '2': return 'bg-[#FFF3E0] border-orange-200/50 text-[#FF9500] font-bold'
      case '3': return 'bg-[#FFF9E6] border-amber-200/40 text-amber-600 font-bold'
      case '4': return 'bg-[#E8F5E9]/75 border-[#34C759]/20 text-[#183D3D] font-bold'
      case '5': return 'bg-[#E8F5E9] border-[#34C759]/30 text-[#34C759] font-bold'
      default: return 'bg-white border-slate-100 text-[#64748B]'
    }
  }

  const handleSaveAll = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
    }, 800)
  }

  if (loading && classes.length === 0) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#34C759]" />
      </div>
    )
  }

  const uniqueSubjectNames = Array.from(new Set(subjects.map(s => s.name)))

  return (
    <div className="space-y-6 font-sans selection:bg-[#E8F5E9] selection:text-[#183D3D]">
      
      {/* Title Header with Select Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#183D3D] tracking-tight">Penilaian</h2>
          <p className="text-[#64748B] mt-1 text-sm font-medium">Masukkan nilai kompetensi siswa (skala 1-5).</p>
        </div>
        
        <div className="flex gap-2">
          {/* Class Select */}
          <Select value={selectedClassId} onValueChange={(val) => val && setSelectedClassId(val)}>
            <SelectTrigger className="w-[150px] rounded-2xl border-2 border-slate-100 font-semibold text-xs text-[#183D3D] bg-white h-10 cursor-pointer">
              <SelectValue placeholder="Pilih Kelas">
                {selectedClassId === 'all' ? 'all' : classes.find(c => String(c.id) === selectedClassId)?.name || 'Pilih Kelas'}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">all</SelectItem>
              {classes.map(c => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {/* Subject Select */}
          <Select value={selectedSubjectName} onValueChange={(val) => val && setSelectedSubjectName(val)}>
            <SelectTrigger className="w-[200px] rounded-2xl border-2 border-slate-100 font-semibold text-xs text-[#183D3D] bg-white h-10 cursor-pointer">
              <SelectValue placeholder="Pilih Mapel">
                {selectedSubjectName || 'Pilih Mapel'}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {uniqueSubjectNames.map(name => (
                <SelectItem key={name} value={name}>{name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* GRADING PANEL CARD */}
      <section className="clay-card p-6 md:p-8 space-y-6 bg-white relative">
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-[#34C759]" />
          </div>
        ) : (
          <>
            {/* Subject CP Header with Minimize/Collapse */}
            <div className="space-y-3 bg-[#F8FAFC]/60 p-5 rounded-2xl border border-slate-100/50">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-[#183D3D] flex items-center gap-2">
                  <span>- {selectedSubjectName || 'CP'}</span>
                  {cpNarrations.length > 1 && (
                    <span className="bg-[#E8F5E9] text-[#34C759] text-[10px] px-2.5 py-0.5 rounded-full font-bold border border-green-100">
                      {cpNarrations.length} Elemen/CP
                    </span>
                  )}
                </h3>
                
                <button 
                  onClick={() => setCpCollapsed(!cpCollapsed)}
                  className="text-[#34C759] hover:text-[#183D3D] text-xs font-bold transition-all duration-150 cursor-pointer flex items-center gap-1.5 bg-white hover:bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-100 shadow-[0_2px_4px_rgba(24,61,61,0.03)] hover:scale-[1.01]"
                >
                  <span>{cpCollapsed ? 'Lihat CP Lengkap' : 'Minimize'}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${cpCollapsed ? '' : 'rotate-180'}`} />
                </button>
              </div>
              
              <div className={`relative transition-all duration-300 ${cpCollapsed ? 'max-h-16 overflow-hidden' : 'max-h-[1000px]'}`}>
                {cpCollapsed ? (
                  <p className="text-xs text-[#64748B] leading-relaxed max-w-5xl">
                    <span className="font-bold text-[#183D3D]">Capaian Pembelajaran:</span> {cpNarrations[0] || 'Belum ada CP narasi.'} ...
                  </p>
                ) : (
                  <div className="space-y-3 mt-2 divide-y divide-slate-100">
                    <div className="text-xs text-[#64748B] leading-relaxed font-bold text-[#183D3D] pb-1">
                      Daftar Lengkap Capaian Pembelajaran:
                    </div>
                    {cpNarrations.map((text, idx) => (
                      <div key={idx} className={`text-xs text-[#64748B] leading-relaxed max-w-5xl ${idx > 0 ? 'pt-3' : ''}`}>
                        {text}
                      </div>
                    ))}
                  </div>
                )}
                {cpCollapsed && cpNarrations.length > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#F8FAFC] to-transparent pointer-events-none" />
                )}
              </div>
            </div>

            {/* Students Scores Table */}
            <div className="rounded-2xl border border-slate-100/80 bg-slate-50/10 max-h-[60vh] overflow-auto relative">
              <table className="w-full caption-bottom text-sm border-collapse">
                <TableHeader className="bg-slate-50 z-15 shadow-[0_2px_0_rgba(24,61,61,0.05)]">
                  <TableRow className="border-b border-slate-100 hover:bg-transparent bg-inherit">
                    <TableHead className="font-bold text-[#183D3D] text-xs py-4 w-[240px] sticky left-0 top-0 z-30 bg-slate-50 border-r border-slate-100/80 rounded-tl-2xl">Siswa</TableHead>
                    {tpContents.map((tp, idx) => (
                      <TableHead key={tp.id} className="min-w-[280px] py-4 align-top sticky top-0 z-20 bg-slate-50" title={tp.description}>
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-[#183D3D] text-xs">TP.{idx + 1}</span>
                          <span className="text-[10px] text-[#64748B] font-medium leading-relaxed whitespace-normal max-w-[260px]">
                            {tp.description}
                          </span>
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={tpContents.length + 1} className="text-center text-[#64748B] font-semibold py-12">
                        Tidak ada siswa di kelas ini.
                      </TableCell>
                    </TableRow>
                  ) : (
                    students.map(student => (
                      <TableRow key={student.id} className="border-b border-slate-100/50 hover:bg-slate-50/40 transition-colors">
                        <TableCell className="font-bold text-sm text-[#183D3D] py-4 sticky left-0 z-10 bg-white border-r border-slate-100/80">
                          {student.name}
                        </TableCell>
                        {tpContents.map(tp => {
                          const scoreKey = `${student.id}-${tp.id}`
                          const currentScore = scores[scoreKey]
                          return (
                            <TableCell key={tp.id} className="py-3">
                              <Select 
                                value={currentScore || ""} 
                                onValueChange={(val) => handleScoreChange(student.id, tp.id, tp.subject_id, val || "")}
                              >

                                <SelectTrigger className={`w-[130px] h-9 rounded-xl border-2 font-bold text-xs cursor-pointer transition-colors ${getScoreBadgeColor(currentScore)}`}>
                                  <SelectValue placeholder="Beri Nilai" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="1">1 - Perlu Intervensi</SelectItem>
                                  <SelectItem value="2">2 - Berkembang</SelectItem>
                                  <SelectItem value="3">3 - Cukup</SelectItem>
                                  <SelectItem value="4">4 - Baik</SelectItem>
                                  <SelectItem value="5">5 - Sangat Baik</SelectItem>
                                </SelectContent>
                              </Select>
                            </TableCell>
                          )
                        })}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </table>
            </div>

            {/* Simpan Penilaian Action */}
            <div className="flex justify-end pt-4">
              <button 
                onClick={handleSaveAll}
                disabled={saving}
                className="bg-[#FF3B30] border-2 border-[#e6352b] rounded-2xl text-white font-bold text-sm shadow-[0_8px_16px_rgba(255,59,48,0.18),inset 0 2px 4px rgba(255,255,255,0.4),inset 0 -4px 0 rgba(0,0,0,0.15)] hover:scale-[1.01] active:translate-y-px active:shadow-sm transition-all duration-150 px-6 py-3 cursor-pointer flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    Menyimpan...
                  </>
                ) : (
                  'Simpan Penilaian'
                )}
              </button>
            </div>
          </>
        )}
      </section>

      {/* Success Alert */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-[#E8F5E9] border-2 border-[#34C759] px-5 py-3.5 rounded-2xl shadow-lg flex items-center gap-3 z-50 animate-in slide-in-from-bottom-6 duration-200">
          <div className="w-6 h-6 rounded-full bg-[#34C759] flex items-center justify-center text-white">
            <Check className="w-3.5 h-3.5 stroke-[3px]" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#183D3D]">Semua nilai berhasil disimpan!</p>
          </div>
        </div>
      )}

    </div>
  )
}
