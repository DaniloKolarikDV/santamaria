import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Megaphone } from "lucide-react";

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

const CampaignsAdmin = () => {
  usePageSEO(
    "Campañas de Salud | Admin | SANTA MARIA",
    "Administración de campañas de salud visibles en el home."
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Administración de Campañas de Salud</h1>
          <p className="text-muted-foreground">Gestioná las campañas que se muestran en el home</p>
        </header>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2"><Megaphone className="h-5 w-5" /> Campañas</h2>
            <Button disabled className="gap-2"><Plus className="h-4 w-4" /> Nueva campaña</Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Listado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Mes de la Mujer</p>
                  <p className="text-sm text-muted-foreground">Marzo</p>
                </div>
                <Badge variant="secondary">Activa</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Día Mundial de la Diabetes</p>
                  <p className="text-sm text-muted-foreground">14 de Noviembre</p>
                </div>
                <Badge variant="secondary">Activa</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Edición y persistencia requieren conectar Supabase.</p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default CampaignsAdmin;
