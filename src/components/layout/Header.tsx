import {Link} from "react-router-dom"
import {Button} from "@/components/ui/button"
import {ModeToggle} from "@/components/mode-toggle.tsx"
import FWELogo from "@/assets/FWE-Logo.svg"

export function Header() {
    return (
        <header
            className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="w-full max-w-none px-6 py-8 space-y-8">
                <div className="flex items-center gap-6">
                    <Link to="/" className="flex items-center space-x-2">
                        <img src={FWELogo} alt="FWE Logo" className="h-8 w-auto dark:brightness-0 dark:invert"/>
                    </Link>
                    <nav className="flex items-center space-x-2">
                        <Button variant="ghost" asChild>
                            <Link to="/persons">Personen</Link>
                        </Button>
                        <Button variant="ghost" asChild>
                            <Link to="/todos">Todos</Link>
                        </Button>
                    </nav>
                    <ModeToggle/>
                </div>
            </div>
        </header>
    )
}
