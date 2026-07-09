'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'

const competencyData = [
  { subject: 'Matematika', score: 4, fullMark: 5 },
  { subject: 'Bahasa Indonesia', score: 5, fullMark: 5 },
  { subject: 'Bahasa Inggris', score: 3, fullMark: 5 },
  { subject: 'IPA', score: 4, fullMark: 5 },
  { subject: 'IPS', score: 5, fullMark: 5 },
  { subject: 'PKn', score: 3, fullMark: 5 },
]

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Rapor Saya</h2>
          <p className="text-muted-foreground">Semester Ganjil 2024/2025</p>
        </div>
        <Button variant="outline" className="w-full sm:w-auto">
          <Printer className="mr-2 h-4 w-4" />
          Cetak / Ekspor
        </Button>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Radar Kompetensi</CardTitle>
            <CardDescription>Visualisasi pencapaian kompetensi berdasarkan mata pelajaran.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={competencyData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} tickCount={6} />
                  <Radar name="Score" dataKey="score" stroke="#E32934" fill="#E32934" fillOpacity={0.5} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ringkasan & Narasi</CardTitle>
            <CardDescription>Deskripsi capaian pembelajaran dari guru mata pelajaran.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-emerald-50 border-emerald-100">
              <h4 className="font-semibold text-emerald-800">Bahasa Indonesia</h4>
              <p className="text-sm text-emerald-700 mt-1">Siswa sangat menguasai materi teks argumentasi dan mampu menyampaikan pendapat dengan struktur yang sangat baik (Sangat Baik).</p>
            </div>
            <div className="p-4 border rounded-lg bg-yellow-50 border-yellow-100">
              <h4 className="font-semibold text-yellow-800">Bahasa Inggris</h4>
              <p className="text-sm text-yellow-700 mt-1">Siswa menunjukkan perkembangan dalam memahami teks naratif, namun perlu lebih banyak berlatih dalam speaking (Cukup).</p>
            </div>
            <div className="p-4 border rounded-lg bg-green-50 border-green-100">
              <h4 className="font-semibold text-green-800">Matematika</h4>
              <p className="text-sm text-green-700 mt-1">Siswa telah menguasai sistem persamaan linear dengan baik (Baik).</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
