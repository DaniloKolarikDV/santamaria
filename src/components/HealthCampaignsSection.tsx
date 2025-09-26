import { Calendar, Heart, Brain, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const HealthCampaignsSection = () => {
  const campaigns = [
    {
      id: 1,
      title: "Mes de la Mujer",
      description: "Marzo: Controles ginecológicos y mamografías con descuentos especiales",
      icon: Heart,
      color: "from-pink-500 to-purple-600",
      month: "Marzo"
    },
    {
      id: 2,
      title: "Día Mundial de la Diabetes",
      description: "14 de Noviembre: Controles gratuitos de glucemia y consultas nutricionales",
      icon: Calendar,
      color: "from-blue-500 to-cyan-600",
      month: "Noviembre"
    },
    {
      id: 3,
      title: "Día de la Salud Mental",
      description: "10 de Octubre: Consultas psicológicas con tarifas preferenciales",
      icon: Brain,
      color: "from-green-500 to-teal-600",
      month: "Octubre"
    },
    {
      id: 4,
      title: "Día de las Personas con Discapacidad",
      description: "3 de Diciembre: Atención especializada y evaluaciones sin costo",
      icon: Users,
      color: "from-indigo-500 to-purple-600",
      month: "Diciembre"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20" id="campanas">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Campañas de Salud
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nos sumamos a las fechas importantes del calendario de salud argentino con servicios especiales
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {campaigns.map((campaign) => {
            const IconComponent = campaign.icon;
            return (
              <Card key={campaign.id} className="group hover:shadow-lg transition-all duration-300 border border-border/50 overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${campaign.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {campaign.title}
                      </CardTitle>
                      <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                        {campaign.month}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {campaign.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            * Los programas pueden variar según disponibilidad. Consultá por más información.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HealthCampaignsSection;