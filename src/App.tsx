import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom'
import {Header} from './components/layout/Header'
import {Footer} from './components/layout/Footer'
import Persons from './pages/Persons'
import Todos from './pages/Todos'
import {ThemeProvider} from "@/components/theme-provider.tsx"


function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <Router>
                <div className="min-h-screen flex flex-col">
                    <Header/>
                    <main className="flex-1">
                        <Routes>
                            <Route path="/" element={<Navigate to="/persons" replace/>}/>
                            <Route path="/persons" element={<Persons/>}/>
                            <Route path="/todos" element={<Todos/>}/>
                        </Routes>
                    </main>
                    <Footer/>
                </div>
            </Router>
        </ThemeProvider>
    )
}

export default App
