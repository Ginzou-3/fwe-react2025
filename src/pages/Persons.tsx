import {useEffect, useMemo, useState, type FormEvent} from "react";
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import {Card, CardHeader, CardTitle, CardContent} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {Skeleton} from "@/components/ui/skeleton";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {Plus} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Datentyp passend zur API                                                  */

/* -------------------------------------------------------------------------- */
interface Person {
    id?: string | number;
    vorname: string;
    name: string;
    strasse: string;
    plz: string;
    ort: string;
    username: string;
}

/* -------------------------------------------------------------------------- */
/*  API-Konstanten                                                            */
/* -------------------------------------------------------------------------- */
const API_URL = import.meta.env.VITE_API_URL ?? "/api/persons";
const AUTH_KEY = import.meta.env.VITE_API_TOKEN ?? "Team#03";

/* ========================================================================== */
/*  Component                                                                 */
/* ========================================================================== */
export default function Persons() {
    /* -------------------------------- State --------------------------------- */
    const [persons, setPersons] = useState<Person[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [form, setForm] = useState<Omit<Person, "id">>({
        vorname: "", name: "", strasse: "", plz: "", ort: "", username: "",
    });

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 10;

    const [open, setOpen] = useState(false);        // Dialog open/close

    /* ------------------------------ Helpers ---------------------------------- */
    const getHeaders = () => {
        const h = new Headers();
        h.append("Authorization", `Bearer ${AUTH_KEY}`);
        return h;
    };

    /* ------------------------------ Fetch ------------------------------------ */
    const fetchPersons = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(API_URL, {headers: getHeaders()});
            if (!res.ok) throw new Error(`[${res.status}] ${res.statusText}`);
            const {data} = (await res.json()) as { data: Person[] };
            setPersons(data);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Unbekannter Fehler.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPersons();
    }, []);

    /* ---------------------------- Search + Paging ---------------------------- */
    const filtered = useMemo(() => {
        if (!search.trim()) return persons;
        const q = search.toLowerCase();
        return persons.filter(p =>
            p.vorname.toLowerCase().includes(q) ||
            p.name.toLowerCase().includes(q) ||
            p.username.toLowerCase().includes(q)
        );
    }, [persons, search]);

    const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const currentPageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    useEffect(() => {
        setPage(1);
    }, [search]);
    useEffect(() => {
        if (page > pageCount) setPage(pageCount);
    }, [pageCount]);

    /* ----------------------------- Form Submit ------------------------------- */
    const resetForm = () =>
        setForm({vorname: "", name: "", strasse: "", plz: "", ort: "", username: ""});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm(prev => ({...prev, [e.target.name]: e.target.value}));

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            const res = await fetch(API_URL + "/crud", {
                method: "POST",
                headers: getHeaders(),
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error(`[${res.status}] ${res.statusText}`);
            resetForm();
            await fetchPersons();
            setOpen(false);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Speichern fehlgeschlagen.");
        }
    };

    /* -------------------------------- UI ------------------------------------ */
    return (
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-10 space-y-12">
            {/* ---------------------------- Personenliste -------------------------- */}
            <Card className="shadow-sm border-muted/40">
                <CardHeader>
                    <CardTitle className="text-2xl font-semibold tracking-tight">
                        Personen
                    </CardTitle>

                    {/* Dialog-Button */}


                </CardHeader>

                {/* ------------------------------ Suche -------------------------------- */}
                <CardContent className="overflow-x-auto">
                    <div className="mb-4 flex items-center gap-4">
                        <Input
                            placeholder="Suche…"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="max-w-xs"
                        />
                        <span className="text-sm text-muted-foreground hidden sm:inline">
                            {filtered.length} Eintrag{filtered.length === 1 ? "" : "e"}
                        </span>

                        <Dialog open={open} onOpenChange={setOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm" className="ml-auto">
                                    <Plus className="h-4 w-4 mr-2"/> Neue Person
                                </Button>
                            </DialogTrigger>

                            <DialogContent className="sm:max-w-lg">
                                <DialogHeader>
                                    <DialogTitle>
                                        Neue Person hinzufügen
                                    </DialogTitle>
                                </DialogHeader>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {[
                                        {label: "Vorname", key: "vorname"},
                                        {label: "Name", key: "name"},
                                        {label: "Straße", key: "strasse"},
                                        {label: "PLZ", key: "plz"},
                                        {label: "Ort", key: "ort"},
                                        {label: "Username", key: "username"},
                                    ].map((f) => (
                                        <Input
                                            key={f.key}
                                            name={f.key}
                                            placeholder={f.label}
                                            value={(form as any)[f.key]}
                                            onChange={handleChange}
                                            required
                                            className="w-full placeholder:text-center"
                                        />
                                    ))}

                                    <div className="flex gap-2">
                                        <Button type="submit" className="flex-1 h-10">
                                            Speichern
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="h-10"
                                            onClick={resetForm}
                                        >
                                            Zurücksetzen
                                        </Button>
                                    </div>
                                </form>

                                {error && (
                                    <p className="rounded-md border border-destructive/40
                    bg-destructive/10 p-3 text-destructive mt-4">
                                        {error}
                                    </p>
                                )}
                            </DialogContent>
                        </Dialog>

                    </div>

                    {/* ----------------------------- Tabelle --------------------------- */}
                    <div className="rounded-lg border bg-card">
                        <Table>
                            <TableHeader className="bg-muted/50">
                                <TableRow>
                                    <TableHead>Vorname</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Straße</TableHead>
                                    <TableHead>PLZ</TableHead>
                                    <TableHead>Ort</TableHead>
                                    <TableHead>Username</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {loading && [...Array(3)].map((_, i) => (
                                    <TableRow key={i}>
                                        <TableCell colSpan={6} className="py-4">
                                            <Skeleton className="h-6 w-full"/>
                                        </TableCell>
                                    </TableRow>
                                ))}

                                {!loading && currentPageData.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} className="py-4 text-center">
                                            Keine Personen gefunden.
                                        </TableCell>
                                    </TableRow>
                                )}

                                {!loading && currentPageData.map(p => (
                                    <TableRow key={p.id} className="hover:bg-muted/30">
                                        <TableCell className="font-medium">{p.vorname}</TableCell>
                                        <TableCell>{p.name}</TableCell>
                                        <TableCell>{p.strasse}</TableCell>
                                        <TableCell>{p.plz}</TableCell>
                                        <TableCell>{p.ort}</TableCell>
                                        <TableCell>{p.username}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* --------------------------- Pagination -------------------------- */}
                    <div className="flex flex-col sm:flex-row sm:items-center
                          sm:justify-between gap-4 mt-4">
            <span className="text-sm text-muted-foreground">
              Seite {page} von {pageCount}
            </span>
                        <div className="space-x-2">
                            <Button variant="outline" size="sm"
                                    disabled={page === 1}
                                    onClick={() => setPage(p => p - 1)}>
                                Zurück
                            </Button>
                            <Button variant="outline" size="sm"
                                    disabled={page === pageCount}
                                    onClick={() => setPage(p => p + 1)}>
                                Weiter
                            </Button>
                        </div>
                    </div>

                    {error && (
                        <p className="mt-4 rounded-md border border-destructive/40
                           bg-destructive/10 p-3 text-destructive">
                            {error}
                        </p>
                    )}
                </CardContent>
            </Card>
        </main>
    );
}
