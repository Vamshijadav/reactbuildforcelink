import Header from "./components/Header"
import Hero from "./components/Hero"
import SearchSection from "./components/SearchSection"
import Connections from "./components/Connections"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <SearchSection />
        <Connections />
      </main>
      <Footer />
    </div>
  )
}
