import { Outlet } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container-responsive pt-20 pb-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}


