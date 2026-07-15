import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Pencil, Trash2 } from 'lucide-react'
import { getStudents, getClasses, getExpertises } from '@/app/actions/student'
import { StudentForm, ClassForm, ExpertiseForm, EditStudentForm, DeleteStudentButton } from '@/components/admin/StudentForm'

export default async function StudentsPage() {
  const students = await getStudents()
  const classes = await getClasses()
  const expertises = await getExpertises()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Manajemen Siswa</h2>
          <p className="text-muted-foreground">Daftar siswa dan penempatan kelas.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ClassForm />
          <ExpertiseForm />
          <StudentForm classes={classes} expertises={expertises} />
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Data Siswa</CardTitle>
          <CardDescription>Total {students?.length || 0} siswa terdaftar di sistem.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Siswa</TableHead>
                  <TableHead>Tahun Ajaran</TableHead>
                  <TableHead>Kelas</TableHead>
                  <TableHead>Expertise</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(!students || students.length === 0) ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                      Belum ada data siswa.
                    </TableCell>
                  </TableRow>
                ) : students.map(student => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.classes?.academic_year || '-'}</TableCell>
                    <TableCell>{student.classes?.name || '-'}</TableCell>
                    <TableCell>{student.expertises?.name || '-'}</TableCell>
                    <TableCell className="text-right">
                      <EditStudentForm student={student} classes={classes} expertises={expertises} />
                      <DeleteStudentButton id={student.id} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
