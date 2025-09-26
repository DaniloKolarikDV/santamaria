import { Button } from '@/components/ui/button';
import { Calendar, Users, Clock, Shield } from 'lucide-react';
import heroImage from '@/assets/hero-clinic.jpg';

const HeroSection = () => {
  const scrollToTurnos = () => {
    const element = document.getElementById('turnos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCampanas = () => {
    const element = document.getElementById('campanas');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToMedicos = () => {
    const element = document.getElementById('medicos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Clínica Santa María - Instalaciones modernas" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/80 to-pink-400/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="block">SANTA MARÍA</span>
            <span className="block text-2xl md:text-3xl font-normal opacity-90">
              Cuidamos tu salud con excelencia
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Sacá tu turno online de forma rápida y sencilla
          </p>

          {/* Online Status Badge */}
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
            <div className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse"></div>
            <span className="text-white font-medium">
              2 médicos disponibles para turnos online ahora
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              onClick={scrollToTurnos}
              size="lg"
              className="bg-white text-primary hover:bg-white/90 px-8 py-4 text-lg font-semibold rounded-xl shadow-hero transition-smooth hover:scale-105"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Sacar Turno Online
            </Button>
            <Button 
              onClick={scrollToMedicos}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold rounded-xl backdrop-blur-sm bg-white/10"
            >
              <Users className="w-5 h-5 mr-2" />
              Conocer Médicos
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <button 
              onClick={scrollToCampanas}
              className="bg-white/20 backdrop-blur-md rounded-xl p-6 text-center border border-white/30 shadow-lg hover:bg-white/30 transition-all duration-300 cursor-pointer"
            >
              <Clock className="w-8 h-8 mx-auto mb-3 text-white drop-shadow-sm" />
              <h3 className="font-bold mb-2 text-white text-shadow-sm">Mes de la Mujer</h3>
              <p className="text-sm text-white/95 font-medium">Marzo - Controles ginecológicos</p>
            </button>
            <button 
              onClick={scrollToCampanas}
              className="bg-white/20 backdrop-blur-md rounded-xl p-6 text-center border border-white/30 shadow-lg hover:bg-white/30 transition-all duration-300 cursor-pointer"
            >
              <Shield className="w-8 h-8 mx-auto mb-3 text-white drop-shadow-sm" />
              <h3 className="font-bold mb-2 text-white text-shadow-sm">Día Mundial de la Diabetes</h3>
              <p className="text-sm text-white/95 font-medium">14 de Noviembre - Controles gratuitos</p>
            </button>
            <button 
              onClick={scrollToCampanas}
              className="bg-white/20 backdrop-blur-md rounded-xl p-6 text-center border border-white/30 shadow-lg hover:bg-white/30 transition-all duration-300 cursor-pointer"
            >
              <Users className="w-8 h-8 mx-auto mb-3 text-white drop-shadow-sm" />
              <h3 className="font-bold mb-2 text-white text-shadow-sm">Salud Mental</h3>
              <p className="text-sm text-white/95 font-medium">10 de Octubre - Consultas preferenciales</p>
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default HeroSection;