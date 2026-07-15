'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { Printer, Loader2 } from 'lucide-react'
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Rapor Saya</h2>
          <p className="text-muted-foreground">Semester Ganjil 2024/2025</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <Select value={selectedClassId} onValueChange={(val) => setSelectedClassId(val || '')}>
            <SelectTrigger className="w-[170px]">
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

          <Select value={selectedStudentId} onValueChange={(val) => val && setSelectedStudentId(val)}>
            <SelectTrigger className="w-[250px]">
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
          
          <Button variant="outline" className="w-full sm:w-auto" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" />
            Cetak / Ekspor
          </Button>
        </div>
      </div>
      
      {loading ? (
        <div className="flex h-[400px] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Radar Kompetensi</CardTitle>
              <CardDescription>Visualisasi pencapaian kompetensi berdasarkan mata pelajaran.</CardDescription>
            </CardHeader>
            <CardContent>
              {radarData.length === 0 ? (
                <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                  Belum ada nilai yang dimasukkan.
                </div>
              ) : (
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={30} domain={[0, 5]} tickCount={6} />
                      <Radar name="Score" dataKey="score" stroke="#E32934" fill="#E32934" fillOpacity={0.5} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ringkasan & Narasi</CardTitle>
              <CardDescription>Deskripsi capaian pembelajaran dari guru mata pelajaran.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.keys(subjectsMap).length === 0 ? (
                <div className="text-center p-4 text-muted-foreground">Belum ada narasi.</div>
              ) : (
                Object.values(subjectsMap).map(subj => {
                  let colorClass = "bg-gray-50 border-gray-100 text-gray-800"
                  let titleColorClass = "text-gray-800"
                  let text = "Siswa menunjukkan perkembangan yang sesuai harapan."
                  
                  const avg = subj.totalScore / subj.count
                  
                  if (avg >= 4) {
                    colorClass = "bg-green-50 border-green-100 text-green-700"
                    titleColorClass = "text-green-800"
                    text = `Siswa sangat menguasai materi ${subj.name} dan mampu menerapkannya dengan sangat baik (Sangat Baik).`
                  } else if (avg >= 3) {
                    colorClass = "bg-yellow-50 border-yellow-100 text-yellow-700"
                    titleColorClass = "text-yellow-800"
                    text = `Siswa menunjukkan perkembangan dalam memahami materi ${subj.name}, namun perlu konsistensi lebih (Cukup).`
                  } else {
                    colorClass = "bg-red-50 border-red-100 text-red-700"
                    titleColorClass = "text-red-800"
                    text = `Siswa perlu intervensi khusus dan pendampingan lebih lanjut pada materi ${subj.name} (Perlu Bimbingan).`
                  }
                  
                  return (
                    <div key={subj.name} className={`p-4 border rounded-lg ${colorClass}`}>
                      <h4 className={`font-semibold ${titleColorClass}`}>{subj.name}</h4>
                      <p className="text-sm mt-1">{text}</p>
                    </div>
                  )
                })
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
