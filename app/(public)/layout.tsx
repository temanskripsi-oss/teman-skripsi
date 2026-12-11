import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MaintenanceGate from '@/components/layout/MaintenanceGate'
import { MAINTENANCE_AKTIF } from '@/lib/maintenance'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const isi = (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  )

  if (MAINTENANCE_AKTIF) {
    return <MaintenanceGate>{isi}</MaintenanceGate>
  }

  return isi
}
