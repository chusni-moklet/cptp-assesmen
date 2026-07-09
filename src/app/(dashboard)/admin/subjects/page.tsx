import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Pencil, Trash2 } from 'lucide-react'
import { getSubjects, deleteSubject } from '@/app/actions/subject'
import { SubjectForm } from '@/components/admin/SubjectForm'
import { EditSubjectForm } from '@/components/admin/EditSubjectForm'
import { SemesterFilter } from '@/components/admin/SemesterFilter'
import { Suspense } from 'react'

export default async function SubjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedSearchParams = await searchParams
  const subjects = await getSubjects()
  
  const semesterFilter = typeof resolvedSearchParams.semester === 'string' ? resolvedSearchParams.semester : 'all'
  const filteredSubjects = semesterFilter === 'all' 
    ? subjects 
    : subjects.filter(s => s.semester === semesterFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Mata Pelajaran & CP</h2>
          <p className="text-muted-foreground">Kelola Capaian Pembelajaran (CP) dan Tujuan Pembelajaran (TP).</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Suspense fallback={<div className="h-10 w-[180px] rounded-md bg-muted animate-pulse"></div>}>
            <SemesterFilter />
          </Suspense>
          <SubjectForm />
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Daftar Mata Pelajaran</CardTitle>
          <CardDescription>Kurikulum Merdeka - Semua Fase</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border max-h-[60vh] overflow-auto relative">
            <Table>
              <TableHeader className="sticky top-0 bg-card z-10 shadow-sm">
                <TableRow>
                  <TableHead className="w-[120px]">Mata Pelajaran</TableHead>
                  <TableHead className="w-[100px]">Semester</TableHead>
                  <TableHead className="w-[80px]">Fase</TableHead>
                  <TableHead className="w-[120px]">Elemen</TableHead>
                  <TableHead className="min-w-[250px]">Capaian Pembelajaran (CP)</TableHead>
                  <TableHead className="min-w-[250px]">Tujuan Pembelajaran (TP)</TableHead>
                  <TableHead className="text-right w-[80px]">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(!filteredSubjects || filteredSubjects.length === 0) ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                      Belum ada data mata pelajaran.
                    </TableCell>
                  </TableRow>
                ) : filteredSubjects.map(item => {
                  const firstCP = item.cp_contents?.[0]
                  const tpList = firstCP?.tp_contents || []
                  
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-semibold align-top">{item.name}</TableCell>
                      <TableCell className="align-top">{item.semester || '-'}</TableCell>
                      <TableCell className="align-top">{firstCP ? `Fase ${firstCP.phase}` : '-'}</TableCell>
                      <TableCell className="align-top">{firstCP?.element || '-'}</TableCell>
                      <TableCell className="text-sm text-muted-foreground align-top whitespace-normal">
                        <div className="max-w-[400px] whitespace-pre-wrap">
                          {firstCP?.text_narration || '-'}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground align-top whitespace-normal">
                        <div className="max-w-[400px]">
                          {tpList.length > 0 ? (
                            <ul className="list-disc list-outside ml-4 space-y-1">
                              {tpList.map((tp: any) => (
                                <li key={tp.id}>{tp.description}</li>
                              ))}
                            </ul>
                          ) : '-'}
                        </div>
                      </TableCell>
                      <TableCell className="text-right align-top flex justify-end gap-2">
                        <EditSubjectForm subject={item} />
                        <form action={deleteSubject.bind(null, item.id)}>
                          <Button type="submit" variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </form>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
