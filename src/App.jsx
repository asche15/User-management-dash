import { useState } from "react"
import Header from "./components/Header"
import SideBar from "./components/SideBar"
import AllRoutes from "./Routes/AllRoutes"
function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#f5f6f8]">
      <SideBar isSidebarOpen={isSidebarOpen} onCloseSidebar={() => setIsSidebarOpen(false)} />
      <Header onOpenSidebar={() => setIsSidebarOpen(true)} />
      <main className="pt-20 sm:pl-64">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <AllRoutes/>
        </div>
      </main>
    </div>
  )
}

export default App
