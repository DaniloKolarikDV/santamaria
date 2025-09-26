import { Heart, Baby, Bone, UserCheck, Clock, CreditCard, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
  const scrollToTurnos = () => {
    const element = document.getElementById('turnos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const specialties = [
    {
      icon: Heart,
      name: "Cardiología",
      description: "Cuidado integral del corazón y sistema cardiovascular",
      onlineAvailable: true
    },
    {
      icon: Baby,
      name: "Pediatría",  
      description: "Atención especializada para niños y adolescentes",
      onlineAvailable: true
    },
    {
      icon: Bone,
      name: "Traumatología",
      description: "Tratamiento de lesiones y problemas osteomusculares",
      onlineAvailable: false
    },
    {
      icon: UserCheck,
      name: "Ginecología",
      description: "Salud integral de la mujer",
      onlineAvailable: false
    },
    {
      icon: Heart,
      name: "Clínica Médica",
      description: "Consultas generales y chequeos preventivos",
      onlineAvailable: false
    }
  ];

  const schedules = [
    { day: "Lunes a Viernes", hours: "8:00 - 20:00" },
    { day: "Sábados", hours: "8:00 - 14:00" },
    { day: "Domingos", hours: "Emergencias únicamente" }
  ];

  const insurances = [
    "OSDE", "Swiss Medical", "Galeno", "Medicus", "PAMI", 
    "IOMA", "APROSS", "OSECAC", "Particular"
  ];

  return (
    <section id="servicios" className="py-20 bg-gradient-to-b from-white to-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Servicios de la Clínica
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos atención médica integral con profesionales especializados 
            y la tecnología más avanzada
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {specialties.map((specialty, index) => (
            <div key={index} className="card-medical group">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-xl">
                  <specialty.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {specialty.name}
                    </h3>
                    {specialty.onlineAvailable && (
                      <Button 
                        onClick={scrollToTurnos}
                        size="sm"
                        className="btn-medical text-xs px-3 py-1 h-auto"
                      >
                        <Calendar className="w-3 h-3 mr-1" />
                        Sacar turno online
                      </Button>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {specialty.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Schedules */}
          <div className="card-medical">
            <div className="flex items-center mb-4">
              <Clock className="w-6 h-6 text-primary mr-3" />
              <h3 className="text-xl font-semibold text-foreground">
                Horarios de Atención
              </h3>
            </div>
            <div className="space-y-3">
              {schedules.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-muted-foreground">{schedule.day}</span>
                  <span className="font-medium text-foreground">{schedule.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Insurance */}
          <div className="card-medical">
            <div className="flex items-center mb-4">
              <CreditCard className="w-6 h-6 text-primary mr-3" />
              <h3 className="text-xl font-semibold text-foreground">
                Coberturas Médicas
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {insurances.map((insurance, index) => (
                <span key={index} className="text-muted-foreground">
                  • {insurance}
                </span>
              ))}
            </div>
          </div>

          {/* Emergency */}
          <div className="card-medical bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="flex items-center mb-4">
              <div className="w-6 h-6 bg-red-500 rounded-full mr-3 animate-pulse"></div>
              <h3 className="text-xl font-semibold text-foreground">
                Emergencias 24hs
              </h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Atención de emergencias las 24 horas del día, los 7 días de la semana.
            </p>
            <div className="text-2xl font-bold text-primary">
              (3644) 44-5555
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;