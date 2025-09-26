import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { BarChart3, Users, ShieldCheck, Plus } from "lucide-react";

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

const AdminDashboard = () => {
  usePageSEO(
    "Admin General | SANTA MARIA",
    "Panel de administración general del sistema SANTA MARIA."
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Panel de Administración General</h1>
          <p className="text-muted-foreground">SANTA MARIA — Gestión del sistema</p>
        </header>

        <section aria-labelledby="stats" className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BarChart3 className="h-5 w-5" /> Visitas del sitio</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">—</p>
              <p className="text-sm text-muted-foreground">Conectar analíticas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5" /> Médicos activos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">—</p>
              <p className="text-sm text-muted-foreground">Requiere base de datos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Turnos online</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">—</p>
              <p className="text-sm text-muted-foreground">Estado general</p>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="medicos" className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 id="medicos" className="text-xl font-semibold">Médicos</h2>
            <Button disabled className="gap-2"><Plus className="h-4 w-4" /> Agregar médico</Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Listado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">—</p>
                  <p className="text-sm text-muted-foreground">Sin datos. Conecta Supabase.</p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="secondary">Turnos online</Badge>
                  <Switch disabled aria-label="Toggle turnos online" />
                  <Button size="sm" variant="outline" disabled>Habilitar</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Autenticación y datos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Este panel requiere conexión a Supabase para login con credenciales, gestión de usuarios y almacenamiento de datos.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
