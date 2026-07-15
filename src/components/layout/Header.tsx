import { Bell, UserCircle, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { logout } from '@/app/actions/auth'

export function Header() {
  return (
    <header className="h-16 border-b bg-background flex items-center justify-between px-6 sticky top-0 z-10">
      <div>
        <h1 className="text-xl font-semibold">Penilaian Kompetensi</h1>
      </div>
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon">
          <Bell className="w-5 h-5" />
        </Button>
        <div className="flex items-center space-x-2 border-r pr-4 mr-2">
          <UserCircle className="w-8 h-8 text-muted-foreground" />
          <div className="hidden md:block">
            <p className="text-sm font-medium leading-none">Pengguna</p>
            <p className="text-xs text-muted-foreground">Admin/Guru</p>
          </div>
        </div>
        <form action={logout}>
          <Button variant="outline" size="sm" type="submit" className="gap-2">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Keluar</span>
          </Button>
        </form>
      </div>
    </header>
  )
}
