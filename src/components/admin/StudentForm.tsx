'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { createStudent, createClass, createExpertise, updateStudent, deleteStudent } from '@/app/actions/student'

export function StudentForm({ classes, expertises }: { classes: any[], expertises: any[] }) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [classId, setClassId] = useState('')
  const [expertiseId, setExpertiseId] = useState('')

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    try {
      formData.set('class_id', classId)
      formData.set('expertise_id', expertiseId)
      await createStudent(formData)
      setOpen(false)
      setClassId('')
      setExpertiseId('')
    } catch (error) {
      console.error(error)
      alert("Gagal menambahkan siswa")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus className="mr-2 h-4 w-4" />
        Tambah Siswa
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tambah Data Siswa</DialogTitle>
          <DialogDescription>Masukkan detail siswa baru beserta keahlian/jurusannya.</DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Lengkap</Label>
            <Input id="name" name="name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="class_id">Kelas</Label>
            <Select name="class_id" value={classId} onValueChange={(val) => setClassId(val || '')} required>
              <SelectTrigger>
                <SelectValue placeholder="Pilih Kelas">
                  {classId ? classes?.find(c => String(c.id) === classId)?.name : null}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {classes?.map(c => (
                  <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="expertise_id">Expertise (Bidang Keahlian)</Label>
            <Select name="expertise_id" value={expertiseId} onValueChange={(val) => setExpertiseId(val || '')}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih Expertise">
                  {expertiseId ? expertises?.find(e => String(e.id) === expertiseId)?.name : null}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {expertises?.map(e => (
                  <SelectItem key={e.id} value={String(e.id)}>{e.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Batal</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function ClassForm() {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    try {
      await createClass(formData)
      setOpen(false)
    } catch (error) {
      console.error(error)
      alert("Gagal menambahkan kelas")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="secondary" />}>
        <Plus className="mr-2 h-4 w-4" />
        Tambah Kelas
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tambah Kelas Baru</DialogTitle>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Kelas (contoh: 10A)</Label>
            <Input id="name" name="name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="academic_year">Tahun Ajaran</Label>
            <Input id="academic_year" name="academic_year" defaultValue="2024/2025" required />
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Batal</Button>
            <Button type="submit" disabled={isSubmitting}>Simpan</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function ExpertiseForm() {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    try {
      await createExpertise(formData)
      setOpen(false)
    } catch (error) {
      console.error(error)
      alert("Gagal menambahkan expertise")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="secondary" />}>
        <Plus className="mr-2 h-4 w-4" />
        Tambah Expertise
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tambah Expertise Baru</DialogTitle>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Expertise (contoh: Rekayasa Perangkat Lunak)</Label>
            <Input id="name" name="name" required />
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Batal</Button>
            <Button type="submit" disabled={isSubmitting}>Simpan</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function EditStudentForm({ student, classes, expertises }: { student: any, classes: any[], expertises: any[] }) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [classId, setClassId] = useState(student.class_id ? String(student.class_id) : '')
  const [expertiseId, setExpertiseId] = useState(student.expertise_id ? String(student.expertise_id) : '')

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    try {
      formData.set('class_id', classId)
      formData.set('expertise_id', expertiseId)
      await updateStudent(student.id, formData)
      setOpen(false)
    } catch (error) {
      console.error(error)
      alert("Gagal memperbarui siswa")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" />}>
        <Pencil className="h-4 w-4" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Data Siswa</DialogTitle>
          <DialogDescription>Perbarui detail siswa.</DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Lengkap</Label>
            <Input id="name" name="name" defaultValue={student.name} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="class_id">Kelas</Label>
            <Select name="class_id" value={classId} onValueChange={(val) => setClassId(val || '')} required>
              <SelectTrigger>
                <SelectValue placeholder="Pilih Kelas">
                  {classId ? classes?.find(c => String(c.id) === classId)?.name : null}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {classes?.map(c => (
                  <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="expertise_id">Expertise (Bidang Keahlian)</Label>
            <Select name="expertise_id" value={expertiseId} onValueChange={(val) => setExpertiseId(val || '')}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih Expertise">
                  {expertiseId ? expertises?.find(e => String(e.id) === expertiseId)?.name : null}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {expertises?.map(e => (
                  <SelectItem key={e.id} value={String(e.id)}>{e.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Batal</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function DeleteStudentButton({ id }: { id: string }) {
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    if (!confirm('Apakah Anda yakin ingin menghapus siswa ini?')) return
    
    setIsDeleting(true)
    try {
      await deleteStudent(id)
    } catch (error) {
      console.error(error)
      alert("Gagal menghapus siswa")
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Button 
      variant="ghost" 
      size="icon" 
      className="text-muted-foreground hover:text-destructive"
      onClick={handleDelete}
      disabled={isDeleting}
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  )
}
