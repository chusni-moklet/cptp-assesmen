'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getStudents() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('students')
    .select('*, classes(name, academic_year), expertises(name)')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching students:', error)
    return []
  }
  return data
}

export async function getClasses() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('classes')
    .select('*')
    .order('name', { ascending: true })
  
  if (error) {
    console.error('Error fetching classes:', error)
    return []
  }
  return data
}

export async function getExpertises() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('expertises')
    .select('*')
    .order('name', { ascending: true })
  
  if (error) {
    console.error('Error fetching expertises:', error)
    return []
  }
  return data
}

export async function createStudent(formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get('name') as string
  const expertise_id = formData.get('expertise_id') as string
  const class_id = formData.get('class_id') as string

  const { error } = await supabase.from('students').insert({
    name,
    expertise_id: expertise_id || null,
    class_id: class_id || null
  })

  if (error) throw new Error(error.message)
  
  revalidatePath('/admin/students')
}

export async function updateStudent(id: string, formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get('name') as string
  const expertise_id = formData.get('expertise_id') as string
  const class_id = formData.get('class_id') as string

  const { error } = await supabase.from('students').update({
    name,
    expertise_id: expertise_id || null,
    class_id: class_id || null
  }).eq('id', id)

  if (error) throw new Error(error.message)
  
  revalidatePath('/admin/students')
}

export async function deleteStudent(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase.from('students').delete().eq('id', id)
  
  if (error) throw new Error(error.message)
  
  revalidatePath('/admin/students')
}

export async function createClass(formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get('name') as string
  const academic_year = formData.get('academic_year') as string

  const { error } = await supabase.from('classes').insert({
    name,
    academic_year
  })

  if (error) throw new Error(error.message)
  
  revalidatePath('/admin/students')
}

export async function createExpertise(formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get('name') as string

  const { error } = await supabase.from('expertises').insert({
    name
  })

  if (error) throw new Error(error.message)
  
  revalidatePath('/admin/students')
}
