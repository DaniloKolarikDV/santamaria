import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarDays, Ban, ClipboardList } from "lucide-react";

function usePageSEO(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}

const DoctorDashboard = () => {
  usePageSEO(
    "Panel Médico | SANTA MARIA",
    "Panel para médicos/recepción de SANTA MARIA: administrar turnos y disponibilidad."
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Panel del Médico / Recepción</h1>
          <p className="text-muted-foreground">Administración de agenda y turnos</p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5" /> Agenda</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Próximos turnos aparecerán aquí.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Ban className="h-5 w-5" /> Cancelar día</CardTitle>
            </CardHeader>
            <CardContent>
              <Button disabled variant="outline">Seleccionar fecha</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ClipboardList className="h-5 w-5" /> Cancelar turno</CardTitle>
            </CardHeader>
            <CardContent>
              <Button disabled variant="outline">Buscar turno</Button>
            </CardContent>
          </Card>
        </section>

        <section className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Activación necesaria</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Para habilitar estas funciones (login con credenciales, agenda, cancelaciones) conecta Supabase.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default DoctorDashboard;
