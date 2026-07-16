import { TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Trash2, BookOpen, GraduationCap } from 'lucide-react'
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
    <div className="space-y-8 font-sans selection:bg-[#E8F5E9] selection:text-[#183D3D]">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-[#183D3D] tracking-tight">Mata Pelajaran & CP</h2>
          <p className="text-[#64748B] mt-1 text-sm font-medium">Kelola Capaian Pembelajaran (CP) dan Tujuan Pembelajaran (TP).</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Suspense fallback={<div className="h-10 w-[180px] rounded-2xl bg-slate-100 animate-pulse border border-slate-200/50"></div>}>
            <SemesterFilter />
          </Suspense>
          <SubjectForm />
        </div>
      </div>
      
      {/* Table Card wrapper in Claymorphic */}
      <section className="clay-card p-6 md:p-8 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-[#183D3D]">Daftar Mata Pelajaran</h3>
          <p className="text-xs text-[#64748B] font-medium mt-1">Kurikulum Merdeka - Data Capaian Fase Siswa.</p>
        </div>

        <div className="rounded-2xl border border-slate-100/80 bg-slate-50/10 max-h-[60vh] overflow-auto relative">
          <table className="w-full caption-bottom text-sm">
            <TableHeader className="bg-slate-50 z-10 shadow-[0_2px_0_rgba(24,61,61,0.05)]">
              <TableRow className="border-b border-slate-100 hover:bg-transparent bg-inherit">
                <TableHead className="font-bold text-[#183D3D] text-xs py-4 w-[140px] bg-slate-50 sticky top-0 z-10">Mata Pelajaran</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4 w-[110px] bg-slate-50 sticky top-0 z-10">Semester</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4 w-[90px] bg-slate-50 sticky top-0 z-10">Fase</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4 w-[130px] bg-slate-50 sticky top-0 z-10">Elemen</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4 min-w-[250px] bg-slate-50 sticky top-0 z-10">Capaian Pembelajaran (CP)</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4 min-w-[250px] bg-slate-50 sticky top-0 z-10">Tujuan Pembelajaran (TP)</TableHead>
                <TableHead className="font-bold text-[#183D3D] text-xs py-4 text-right w-[90px] bg-slate-50 sticky top-0 z-10">Aksi</TableHead>
              </TableRow>
            </TableHeader>


            <TableBody>
              {(!filteredSubjects || filteredSubjects.length === 0) ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-[#64748B] font-semibold py-12">
                    Belum ada data mata pelajaran.
                  </TableCell>
                </TableRow>
              ) : filteredSubjects.map(item => {
                const firstCP = item.cp_contents?.[0]
                const tpList = firstCP?.tp_contents || []
                
                return (
                  <TableRow key={item.id} className="border-b border-slate-100/50 hover:bg-slate-50/40 transition-colors align-top">
                    <TableCell className="font-bold text-sm text-[#183D3D] py-4">{item.name}</TableCell>
                    <TableCell className="text-xs text-[#64748B] font-semibold py-4">
                      <span className="inline-block bg-[#E8F5E9] text-[#34C759] px-2.5 py-1 rounded-lg border border-green-100/40 font-bold uppercase tracking-wider">
                        {item.semester || '-'}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-[#64748B] font-semibold py-4">
                      <span className="inline-block bg-[#F3E8FF] text-[#8B5CF6] px-2.5 py-1 rounded-lg border border-purple-100/40 font-bold">
                        {firstCP ? `Fase ${firstCP.phase}` : '-'}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-[#64748B] font-semibold py-4">{firstCP?.element || '-'}</TableCell>
                    <TableCell className="text-xs text-[#64748B] font-medium py-4 whitespace-normal">
                      <div className="max-w-[380px] whitespace-pre-wrap leading-relaxed text-[#64748B]">
                        {firstCP?.text_narration || '-'}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-[#64748B] font-medium py-4 whitespace-normal">
                      <div className="max-w-[380px] leading-relaxed">
                        {tpList.length > 0 ? (
                          <ul className="list-disc list-outside ml-4 space-y-1.5 text-[#64748B]">
                            {tpList.map((tp: any) => (
                              <li key={tp.id} className="marker:text-[#34C759]">{tp.description}</li>
                            ))}
                          </ul>
                        ) : '-'}
                      </div>
                    </TableCell>
                    <TableCell className="text-right py-4 flex justify-end items-center gap-1.5">
                      <EditSubjectForm subject={item} />
                      <form action={deleteSubject.bind(null, item.id)}>
                        <Button 
                          type="submit" 
                          variant="ghost" 
                          size="icon" 
                          className="w-8 h-8 rounded-lg hover:bg-red-50 text-[#64748B] hover:text-[#FF3B30] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </form>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </table>

        </div>
      </section>
    </div>
  )
}
