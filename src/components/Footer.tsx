import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-gradient-to-br from-foreground to-foreground/90 text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Clinic Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">SM</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">SANTA MARÍA</h3>
                <p className="text-white/70 text-sm">Clínica Privada</p>
              </div>
            </div>
            <p className="text-white/80 mb-4">
              Cuidamos tu salud con excelencia y profesionalismo. 
              Más de 10 años brindando atención médica de calidad.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-primary transition-smooth">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-primary transition-smooth">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-primary transition-smooth">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/90">Chacabuco n556</p>
                  <p className="text-white/70 text-sm">H3700 Ciudad Presidencia Roque Sáenz Peña</p>
                  <p className="text-white/70 text-sm">Provincia de Chaco, Argentina</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-white/90">(3644) 44-5555</p>
                  <p className="text-white/70 text-sm">Turnos y consultas</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-red-400 flex-shrink-0" />
                <div>
                  <p className="text-white/90">(3644) 44-5556</p>
                  <p className="text-white/70 text-sm">Emergencias 24hs</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-white/90">info@santamaria.com.ar</p>
                  <p className="text-white/70 text-sm">Información general</p>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Horarios</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-white/90 font-medium">Lunes a Viernes</p>
                  <p className="text-white/70 text-sm">8:00 - 20:00</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-white/90 font-medium">Sábados</p>
                  <p className="text-white/70 text-sm">8:00 - 14:00</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-red-400 flex-shrink-0" />
                <div>
                  <p className="text-white/90 font-medium">Domingos</p>
                  <p className="text-white/70 text-sm">Solo emergencias</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-white/10 rounded-xl">
              <p className="text-white/90 font-medium mb-2">Turnos Online</p>
              <p className="text-white/70 text-sm">
                Disponibles 24/7 para especialidades seleccionadas
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Servicios</h4>
            <ul className="space-y-2 text-white/80">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm">Cardiología</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm">Pediatría</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                <span className="text-sm">Traumatología</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                <span className="text-sm">Ginecología</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                <span className="text-sm">Clínica Médica</span>
              </li>
            </ul>

            <div className="mt-6">
              <h5 className="font-medium text-white/90 mb-3">Obras Sociales</h5>
              <p className="text-white/60 text-sm">
                OSDE, Swiss Medical, Galeno, PAMI, IOMA y más
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="border-t border-white/20 pt-8 mb-8">
          <div className="bg-white/10 rounded-xl p-6">
            <h4 className="text-lg font-semibold mb-4 flex items-center">
              <MapPin className="w-5 h-5 text-primary mr-2" />
              Ubicación
            </h4>
            <div className="bg-white/20 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3539.7234567891234!2d-60.4397123!3d-27.4397123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDI2JzIzLjAiUyA2MMKwMjYnMjMuMCJX!5e0!3m2!1ses!2sar!4v1234567890123"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Clínica Santa María"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/60 text-sm mb-4 md:mb-0">
              © {currentYear} Santa María Clínica Privada. Todos los derechos reservados.
            </div>
          <div className="flex space-x-6 text-sm text-white/60">
            <a href="#" className="hover:text-white transition-smooth">Términos y Condiciones</a>
            <a href="#" className="hover:text-white transition-smooth">Política de Privacidad</a>
            <a href="#" className="hover:text-white transition-smooth">Preguntas Frecuentes</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;