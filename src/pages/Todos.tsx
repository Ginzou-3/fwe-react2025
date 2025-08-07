import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card.tsx";

export default function Todos() {
    return (
        <>
            <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-10 space-y-12">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-semibold tracking-tight">
                            Todos
                        </CardTitle>
                        <CardContent className="overflow-x-auto">
                            Todo functionality will be implemented later.
                        </CardContent>
                    </CardHeader>
                </Card>
            </main>

        </>
    )
}

