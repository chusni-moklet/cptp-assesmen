'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'

const MOCK_STUDENTS = [
  { id: 1, name: 'Andi Saputra', nisn: '0012345678' },
  { id: 2, name: 'Budi Santoso', nisn: '0012345679' },
  { id: 3, name: 'Citra Kirana', nisn: '0012345680' },
]

const MOCK_TP = [
  { id: 'tp1', code: 'TP.1', description: 'Memahami konsep dasar bilangan' },
  { id: 'tp2', code: 'TP.2', description: 'Menerapkan operasi hitung' },
]

export default function TeacherDashboard() {
  const [scores, setScores] = useState<Record<string, string>>({})

  const handleScoreChange = (studentId: number, tpId: string, value: string) => {
    setScores(prev => ({
      ...prev,
      [`${studentId}-${tpId}`]: value
    }))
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

  const generateAutoDescription = (studentId: number) => {
    // Mock logic for auto-description
    const s1 = scores[`${studentId}-tp1`]
    const s2 = scores[`${studentId}-tp2`]
    if (!s1 || !s2) return "Penilaian belum lengkap."
    
    let desc = "Siswa "
    if (s1 === '5' || s2 === '5') desc += "sangat menguasai beberapa materi, "
    if (s1 === '1' || s2 === '1') desc += "namun perlu intervensi khusus pada aspek tertentu."
    if (desc === "Siswa ") desc = "Siswa menunjukkan perkembangan yang sesuai harapan."
    return desc
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Penilaian</h2>
        <p className="text-muted-foreground">Masukkan nilai kompetensi siswa (skala 1-5).</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Class 10A - Matematika (Fase E)</CardTitle>
          <CardDescription>Capaian Pembelajaran: Peserta didik dapat menyelesaikan masalah berkaitan dengan sistem persamaan linear.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Siswa</TableHead>
                  {MOCK_TP.map(tp => (
                    <TableHead key={tp.id} className="min-w-[150px]">{tp.code}</TableHead>
                  ))}
                  <TableHead className="min-w-[300px]">Deskripsi Otomatis</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_STUDENTS.map(student => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">
                      {student.name}
                      <div className="text-xs text-muted-foreground">{student.nisn}</div>
                    </TableCell>
                    {MOCK_TP.map(tp => {
                      const scoreKey = `${student.id}-${tp.id}`
                      const currentScore = scores[scoreKey]
                      return (
                        <TableCell key={tp.id}>
                          <Select 
                            value={currentScore || ""} 
                            onValueChange={(val) => handleScoreChange(student.id, tp.id, val || "")}
                          >
                            <SelectTrigger className={`w-[130px] ${currentScore ? getScoreBadgeColor(currentScore) : ''}`}>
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
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 flex justify-end">
            <Button>Simpan Penilaian</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
