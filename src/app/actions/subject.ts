'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getSubjects() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('subjects')
    .select(`
      id, name, semester,
      cp_contents (
        id, phase, element, text_narration,
        tp_contents (
          id, code, description
        )
      )
    `)
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching subjects:', error)
    return []
  }
  return data
}

export async function createSubject(formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get('name') as string
  const semester = formData.get('semester') as string

  const { data, error } = await supabase.from('subjects').insert({
    name,
    semester
  }).select().single()

  if (error) throw new Error(error.message)
  
  // Optionally, create CP if provided
  const phase = formData.get('phase') as string
  const element = formData.get('element') as string
  const cpText = formData.get('cpText') as string
  const tpText = formData.get('tpText') as string

  if (phase && cpText && data) {
    const { data: cpData, error: cpError } = await supabase.from('cp_contents').insert({
      subject_id: data.id,
      phase,
      element,
      text_narration: cpText
    }).select().single()

    if (cpError) console.error(cpError)

    if (cpData && tpText) {
      const tpList = tpText.split('\n').filter(t => t.trim().length > 0)
      if (tpList.length > 0) {
        const tpInserts = tpList.map((tp, idx) => ({
          cp_id: cpData.id,
          code: `TP.${idx + 1}`,
          description: tp.trim()
        }))
        await supabase.from('tp_contents').insert(tpInserts)
      }
    }
  }

  revalidatePath('/admin/subjects')
}

export async function deleteSubject(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase.from('subjects').delete().eq('id', id)
  
  if (error) throw new Error(error.message)
  
  revalidatePath('/admin/subjects')
}

export async function updateSubject(id: string, formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get('name') as string
  const semester = formData.get('semester') as string
  const phase = formData.get('phase') as string
  const element = formData.get('element') as string
  const cpText = formData.get('cpText') as string
  const tpText = formData.get('tpText') as string

  const { error: subjectError } = await supabase.from('subjects').update({
    name, semester
  }).eq('id', id)
  
  if (subjectError) throw new Error(subjectError.message)

  // Update CP
  const { data: cpData } = await supabase.from('cp_contents')
    .select('id')
    .eq('subject_id', id)
    .limit(1)
    .single()

  if (cpData) {
    await supabase.from('cp_contents').update({
      phase, element, text_narration: cpText
    }).eq('id', cpData.id)

    // Recreate TPs
    await supabase.from('tp_contents').delete().eq('cp_id', cpData.id)
    if (tpText) {
      const tpList = tpText.split('\n').filter(t => t.trim().length > 0)
      if (tpList.length > 0) {
        const tpInserts = tpList.map((tp, idx) => ({
          cp_id: cpData.id,
          code: `TP.${idx + 1}`,
          description: tp.trim()
        }))
        await supabase.from('tp_contents').insert(tpInserts)
      }
    }
  } else if (phase && cpText) {
    const { data: newCp } = await supabase.from('cp_contents').insert({
      subject_id: id,
      phase,
      element,
      text_narration: cpText
    }).select().single()

    if (newCp && tpText) {
      const tpList = tpText.split('\n').filter(t => t.trim().length > 0)
      if (tpList.length > 0) {
        const tpInserts = tpList.map((tp, idx) => ({
          cp_id: newCp.id,
          code: `TP.${idx + 1}`,
          description: tp.trim()
        }))
        await supabase.from('tp_contents').insert(tpInserts)
      }
    }
  }

  revalidatePath('/admin/subjects')
}
