import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Calendar, Phone, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b shadow-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">SM</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">SANTA MARÍA</h1>
              <p className="text-xs text-muted-foreground -mt-1">Clínica Privada</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')} 
              className="text-foreground hover:text-primary transition-smooth"
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('servicios')} 
              className="text-foreground hover:text-primary transition-smooth"
            >
              Servicios
            </button>
            <button 
              onClick={() => scrollToSection('medicos')} 
              className="text-foreground hover:text-primary transition-smooth"
            >
              Nuestros Médicos
            </button>
            <button 
              onClick={() => scrollToSection('contacto')} 
              className="text-foreground hover:text-primary transition-smooth"
            >
              Contacto
            </button>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              onClick={() => scrollToSection('turnos')}
              className="btn-medical"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Sacar Turno Online
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-smooth"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b shadow-card">
            <nav className="px-4 py-6 space-y-4">
              <button 
                onClick={() => scrollToSection('inicio')} 
                className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                Inicio
              </button>
              <button 
                onClick={() => scrollToSection('servicios')} 
                className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                Servicios
              </button>
              <button 
                onClick={() => scrollToSection('medicos')} 
                className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                Nuestros Médicos
              </button>
              <button 
                onClick={() => scrollToSection('contacto')} 
                className="block w-full text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                Contacto
              </button>
              <div className="pt-4 space-y-3">
                <Button 
                  onClick={() => scrollToSection('turnos')}
                  className="w-full btn-medical"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Sacar Turno Online
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;