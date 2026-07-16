import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { getStudents, getClasses, getExpertises } from '@/app/actions/student'
import { StudentForm, ClassForm, ExpertiseForm, EditStudentForm, DeleteStudentButton } from '@/components/admin/StudentForm'

export default async function StudentsPage() {
  const students = await getStudents()
  const classes = await getClasses()
  const expertises = await getExpertises()

  return (
    <div className="space-y-8 font-sans selection:bg-[#E8F5E9] selection:text-[#183D3D]">
      {/* Header and Add Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-[#183D3D] tracking-tight">Manajemen Siswa</h2>
          <p className="text-[#64748B] mt-1 text-sm font-medium">Daftar siswa dan penempatan kelas rombongan belajar.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ClassForm />
          <ExpertiseForm />
          <StudentForm classes={classes} expertises={expertises} />
        </div>
      </div>
      
      {/* Table Card wrapper in Claymorphic */}
      <section className="clay-card p-6 md:p-8 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-[#183D3D]">Data Siswa</h3>
          <p className="text-xs text-[#64748B] font-medium mt-1">Total {students?.length || 0} siswa terdaftar aktif di sistem.</p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-100/80 bg-slate-50/10">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-b border-slate-100 hover:bg-transparent">
                <TableHead className="font-bold text-[#183D3D] text-xs py-4">Nama Siswa</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4">Tahun Ajaran</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4">Kelas</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4">Expertise</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4 text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(!students || students.length === 0) ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-[#64748B] font-semibold py-12">
                    Belum ada data siswa terdaftar.
                  </TableCell>
                </TableRow>
              ) : students.map(student => (
                <TableRow key={student.id} className="border-b border-slate-100/50 hover:bg-slate-50/40 transition-colors">
                  <TableCell className="font-bold text-sm text-[#183D3D] py-4">{student.name}</TableCell>
                  <TableCell className="text-xs text-[#64748B] font-semibold py-4">{student.classes?.academic_year || '-'}</TableCell>
                  <TableCell className="text-xs text-[#64748B] font-semibold py-4">
                    <span className="inline-block bg-[#E3F2FD] text-[#00529C] px-2.5 py-1 rounded-lg border border-blue-100/40 font-bold">
                      {student.classes?.name || '-'}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-[#64748B] font-semibold py-4">
                    <span className="inline-block bg-[#F3E8FF] text-[#8B5CF6] px-2.5 py-1 rounded-lg border border-purple-100/40 font-bold">
                      {student.expertises?.name || '-'}
                    </span>
                  </TableCell>
                  <TableCell className="text-right py-4 flex justify-end items-center gap-2">
                    <EditStudentForm student={student} classes={classes} expertises={expertises} />
                    <DeleteStudentButton id={student.id} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  )
}
