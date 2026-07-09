'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus } from 'lucide-react'
import { createSubject } from '@/app/actions/subject'

export function SubjectForm() {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    try {
      await createSubject(formData)
      setOpen(false)
    } catch (error) {
      console.error(error)
      alert("Gagal menambahkan mata pelajaran")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus className="mr-2 h-4 w-4" />
        Tambah Mapel
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tambah Mata Pelajaran</DialogTitle>
          <DialogDescription>Masukkan nama mata pelajaran baru beserta CP awalnya.</DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Mata Pelajaran</Label>
            <Input id="name" name="name" placeholder="Matematika" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="semester">Semester</Label>
            <Select name="semester" required>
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
            <Input id="phase" name="phase" placeholder="E" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="element">Elemen</Label>
            <Input id="element" name="element" placeholder="Contoh: Menyimak" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cpText">Teks Capaian Pembelajaran</Label>
            <Input id="cpText" name="cpText" placeholder="Peserta didik mampu..." required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tpText">Tujuan Pembelajaran (TP)</Label>
            <textarea
              id="tpText"
              name="tpText"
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
