import { redirect } from 'next/navigation'

export default function Home() {
  // For now, redirect to the admin dashboard as default
  redirect('/admin')
}
