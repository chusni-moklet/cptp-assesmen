'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function SemesterFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentSemester = searchParams.get('semester') || 'all'

  function handleChange(val: string | null) {
    if (!val) return
    const params = new URLSearchParams(searchParams.toString())
    if (val === 'all') {
      params.delete('semester')
    } else {
      params.set('semester', val)
    }
    router.push(`?${params.toString()}`)
  }

  return (
    <Select value={currentSemester} onValueChange={handleChange}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Pilih Semester" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">Semua Semester</SelectItem>
        <SelectItem value="Ganjil">Semester Ganjil</SelectItem>
        <SelectItem value="Genap">Semester Genap</SelectItem>
      </SelectContent>
    </Select>
  )
}
