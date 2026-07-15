'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { getClasses, getStudents } from '@/app/actions/student'
import { getSubjects } from '@/app/actions/subject'
import { getScores, saveScore } from '@/app/actions/assessment'
import { Loader2 } from 'lucide-react'

export default function TeacherDashboard() {
  const [classes, setClasses] = useState<any[]>([])
  const [subjects, setSubjects] = useState<any[]>([])
  
  const [selectedClassId, setSelectedClassId] = useState<string>('')
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('')
  
  const [students, setStudents] = useState<any[]>([])
  const [tpContents, setTpContents] = useState<any[]>([])
  const [cpNarration, setCpNarration] = useState<string>('')
  const [scores, setScores] = useState<Record<string, string>>({})
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Fetch initial dropdown data
  useEffect(() => {
    async function loadInitialData() {
      const [fetchedClasses, fetchedSubjects] = await Promise.all([
        getClasses(),
        getSubjects()
      ])
      setClasses(fetchedClasses || [])
      setSubjects(fetchedSubjects || [])
      
      if (fetchedClasses && fetchedClasses.length > 0) {
        setSelectedClassId('all') // Default to all so we don't miss students
      } else {
        setSelectedClassId('all')
      }
      if (fetchedSubjects && fetchedSubjects.length > 0) setSelectedSubjectId(fetchedSubjects[0].id)
      
      setLoading(false)
    }
    loadInitialData()
  }, [])

  // Fetch students, TPs, and scores when class/subject changes
  useEffect(() => {
    async function loadAssessmentData() {
      if (!selectedClassId || !selectedSubjectId) return
      setLoading(true)
      
      const [allStudents, fetchedScores] = await Promise.all([
        getStudents(),
        getScores(selectedSubjectId, selectedClassId)
      ])
      
      // Filter students by class
      const classStudents = selectedClassId === 'all' 
        ? allStudents || []
        : (allStudents || []).filter(s => s.class_id === selectedClassId)
      setStudents(classStudents)
      
      // Get TPs for selected subject
      const subject = subjects.find(s => s.id === selectedSubjectId)
      let tps: any[] = []
      let cpText = ''
      if (subject && subject.cp_contents && subject.cp_contents.length > 0) {
        cpText = subject.cp_contents[0].text_narration
        tps = subject.cp_contents[0].tp_contents || []
      }
      setTpContents(tps)
      setCpNarration(cpText)
      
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
  }, [selectedClassId, selectedSubjectId, subjects])

  const handleScoreChange = async (studentId: string, tpId: string, value: string) => {
    // Optimistic update
    setScores(prev => ({
      ...prev,
      [`${studentId}-${tpId}`]: value
    }))
    
    try {
      await saveScore(studentId, tpId, selectedSubjectId, parseInt(value))
    } catch (error) {
      console.error("Failed to save score:", error)
      alert("Gagal menyimpan nilai")
    }
  }

  const getScoreBadgeColor = (score: string) => {
    switch(score) {
      case '1': return 'bg-red-100 text-red-800 border-red-200'
      case '2': return 'bg-orange-100 text-orange-800 border-orange-200'
      case '3': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case '4': return 'bg-green-100 text-green-800 border-green-200'
      case '5': return 'bg-emerald-100 text-emerald-800 border-emerald-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const generateAutoDescription = (studentId: string) => {
    if (tpContents.length === 0) return "-"
    
    let hasEmpty = false
    let minScore = 5
    let maxScore = 1
    
    tpContents.forEach(tp => {
      const s = parseInt(scores[`${studentId}-${tp.id}`])
      if (isNaN(s)) {
        hasEmpty = true
      } else {
        if (s < minScore) minScore = s
        if (s > maxScore) maxScore = s
      }
    })
    
    if (hasEmpty) return "Penilaian belum lengkap."
    
    let desc = "Siswa "
    if (maxScore === 5) desc += "sangat menguasai beberapa materi, "
    if (minScore <= 2) desc += "namun perlu intervensi khusus pada aspek tertentu."
    if (desc === "Siswa ") desc = "Siswa menunjukkan perkembangan yang sesuai harapan."
    return desc
  }

  if (loading && classes.length === 0) {
    return <div className="flex h-[400px] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
  }

  const selectedClass = classes.find(c => c.id === selectedClassId)
  const selectedSubject = subjects.find(s => s.id === selectedSubjectId)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Penilaian</h2>
          <p className="text-muted-foreground">Masukkan nilai kompetensi siswa (skala 1-5).</p>
        </div>
        
        <div className="flex gap-2">
          <Select value={selectedClassId} onValueChange={(val) => val && setSelectedClassId(val)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Pilih Kelas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kelas</SelectItem>
              {classes.map(c => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={selectedSubjectId} onValueChange={(val) => val && setSelectedSubjectId(val)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Pilih Mapel" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map(s => (
                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>{selectedClass?.name} - {selectedSubject?.name}</CardTitle>
          <CardDescription>Capaian Pembelajaran: {cpNarration || 'Belum ada CP'}</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[200px]">Siswa</TableHead>
                    {tpContents.map(tp => (
                      <TableHead key={tp.id} className="min-w-[220px]" title={tp.description}>
                        <div className="flex flex-col gap-1 py-2">
                          <span className="font-semibold">{tp.code}</span>
                          <span className="text-xs font-normal text-muted-foreground line-clamp-2" title={tp.description}>
                            {tp.description}
                          </span>
                        </div>
                      </TableHead>
                    ))}
                    <TableHead className="min-w-[300px]">Deskripsi Otomatis</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={tpContents.length + 2} className="text-center h-24">Tidak ada siswa di kelas ini.</TableCell>
                    </TableRow>
                  ) : (
                    students.map(student => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">
                          {student.name}
                        </TableCell>
                        {tpContents.map(tp => {
                          const scoreKey = `${student.id}-${tp.id}`
                          const currentScore = scores[scoreKey]
                          return (
                            <TableCell key={tp.id}>
                              <Select 
                                value={currentScore || ""} 
                                onValueChange={(val) => handleScoreChange(student.id, tp.id, val || "")}
                              >
                                <SelectTrigger className={`w-[200px] ${currentScore ? getScoreBadgeColor(currentScore) : ''}`}>
                                  <SelectValue placeholder="Beri Nilai" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="1">1 - Perlu Intervensi Khusus</SelectItem>
                                  <SelectItem value="2">2 - Mulai Berkembang</SelectItem>
                                  <SelectItem value="3">3 - Cukup</SelectItem>
                                  <SelectItem value="4">4 - Baik</SelectItem>
                                  <SelectItem value="5">5 - Sangat Baik</SelectItem>
                                </SelectContent>
                              </Select>
                            </TableCell>
                          )
                        })}
                        <TableCell>
                          <p className="text-sm text-muted-foreground italic">
                            {generateAutoDescription(student.id)}
                          </p>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
          <div className="mt-4 flex justify-end">
            <Button disabled={loading || saving} onClick={() => alert("Semua nilai sudah tersimpan secara otomatis!")}>
              {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Simpan Penilaian
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
