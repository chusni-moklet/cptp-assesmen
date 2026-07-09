'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Pencil } from 'lucide-react'
import { updateSubject } from '@/app/actions/subject'

interface EditSubjectFormProps {
  subject: any
}

export function EditSubjectForm({ subject }: EditSubjectFormProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const firstCP = subject.cp_contents?.[0]
  const initialCPText = firstCP?.text_narration || ''
  const initialPhase = firstCP?.phase || ''
  const initialElement = firstCP?.element || ''
  const initialTPText = firstCP?.tp_contents?.map((tp: any) => tp.description).join('\n') || ''

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    try {
      await updateSubject(subject.id, formData)
      setOpen(false)
    } catch (error) {
      console.error(error)
      alert("Gagal memperbarui mata pelajaran")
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
          <DialogTitle>Edit Mata Pelajaran</DialogTitle>
          <DialogDescription>Perbarui data mata pelajaran, CP, dan TP.</DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Mata Pelajaran</Label>
            <Input id="name" name="name" defaultValue={subject.name} placeholder="Matematika" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="semester">Semester</Label>
            <Select name="semester" defaultValue={subject.semester || undefined} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Pilih Semester" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Ganjil">Ganjil</SelectItem>
                <SelectItem value="Genap">Genap</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="phase">Fase</Label>
            <Input id="phase" name="phase" defaultValue={initialPhase} placeholder="E" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="element">Elemen</Label>
            <Input id="element" name="element" defaultValue={initialElement} placeholder="Contoh: Menyimak" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cpText">Teks Capaian Pembelajaran</Label>
            <Input id="cpText" name="cpText" defaultValue={initialCPText} placeholder="Peserta didik mampu..." required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tpText">Tujuan Pembelajaran (TP)</Label>
            <textarea
              id="tpText"
              name="tpText"
              defaultValue={initialTPText}
              placeholder="Pisahkan dengan baris baru (Enter) untuk banyak TP..."
              className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              required
            />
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
