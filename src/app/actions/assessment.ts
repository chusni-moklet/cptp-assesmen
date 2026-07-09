'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getScores(subjectId: string, classId: string) {
  const supabase = await createClient()
  
  let query = supabase
    .from('scores')
    .select(`
      id,
      student_id,
      tp_id,
      score,
      students!inner(class_id)
    `)
    .eq('subject_id', subjectId)

  if (classId && classId !== 'all') {
    query = query.eq('students.class_id', classId)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching scores:', error)
    return []
  }
  return data
}

export async function getStudentScores(studentId: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('scores')
    .select(`
      id,
      score,
      subjects(id, name),
      tp_contents(id, code, description)
    `)
    .eq('student_id', studentId)

  if (error) {
    console.error('Error fetching student scores:', error)
    return []
  }
  return data
}

export async function saveScore(studentId: string, tpId: string, subjectId: string, score: number) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('scores')
    .upsert({
      student_id: studentId,
      tp_id: tpId,
      subject_id: subjectId,
      score,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'student_id,tp_id'
    })

  if (error) throw new Error(error.message)
  
  // Real-time broadcasts handle UI updates, but we can also revalidate
  revalidatePath('/teacher')
  revalidatePath('/student')
}
