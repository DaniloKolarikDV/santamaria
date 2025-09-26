import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Star, Users2, Award, Calendar, MapPin, Clock, Phone } from 'lucide-react';

interface DoctorProfileModalProps {
  doctor: {
    id: number;
    name: string;
    specialty: string;
    experience: string;
    description: string;
    image: string;
    onlineAvailable: boolean;
    rating: number;
    patients: number;
  };
  children: React.ReactNode;
  onScheduleAppointment?: () => void;
}

const DoctorProfileModal = ({ doctor, children, onScheduleAppointment }: DoctorProfileModalProps) => {
  const specialtyInfo = {
    "Cardiología": {
      fullDescription: "El Dr. Juan Martínez es un cardiólogo certificado con especialización en medicina cardiovascular. Ha tratado más de 850 pacientes y cuenta con 15 años de experiencia en el diagnóstico y tratamiento de enfermedades del corazón.",
      education: "Universidad Nacional del Nordeste (UNNE) - Cardiología",
      certifications: ["Sociedad Argentina de Cardiología", "Federación Argentina de Cardiología"],
      treatments: ["Electrocardiogramas", "Ecocardiogramas", "Holter", "Ergometrías", "Consultas preventivas"]
    },
    "Pediatría": {
      fullDescription: "La Dra. María López se especializa en el cuidado integral de niños y adolescentes desde el nacimiento hasta los 18 años. Su enfoque cálido y profesional la ha convertido en una de las pediatras más solicitadas de la región.",
      education: "Universidad Nacional de Córdoba - Pediatría",
      certifications: ["Sociedad Argentina de Pediatría", "Certificación en Crecimiento y Desarrollo"],
      treatments: ["Controles de niño sano", "Vacunación", "Diagnóstico de enfermedades infantiles", "Orientación nutricional", "Seguimiento del desarrollo"]
    },
    "Traumatología": {
      fullDescription: "El Dr. Carlos Rodríguez es especialista en traumatología y ortopedia con 18 años de experiencia. Se destaca en el tratamiento de lesiones deportivas y traumatismos del aparato locomotor.",
      education: "Universidad de Buenos Aires (UBA) - Traumatología y Ortopedia",
      certifications: ["Asociación Argentina de Ortopedia y Traumatología", "Especialización en Medicina Deportiva"],
      treatments: ["Fracturas", "Luxaciones", "Lesiones deportivas", "Artroscopias", "Rehabilitación"]
    },
    "Ginecología": {
      fullDescription: "La Dra. Ana García cuenta con 10 años de experiencia en ginecología y se especializa en la salud integral de la mujer. Brinda atención empática y profesional en todas las etapas de la vida.",
      education: "Universidad Católica de Córdoba - Ginecología",
      certifications: ["Sociedad Argentina de Ginecología", "Certificación en Colposcopía"],
      treatments: ["Control ginecológico", "PAP", "Ecografías", "Planificación familiar", "Menopausia"]
    },
    "Clínica Médica": {
      fullDescription: "El Dr. Luis Fernández es médico clínico con 20 años de experiencia en medicina general y preventiva. Su amplio conocimiento lo convierte en el primer contacto ideal para consultas generales.",
      education: "Universidad Nacional del Litoral - Medicina Interna",
      certifications: ["Sociedad Argentina de Medicina Interna", "Certificación en Medicina Preventiva"],
      treatments: ["Chequeos médicos", "Diagnóstico general", "Medicina preventiva", "Control de enfermedades crónicas", "Derivaciones especializadas"]
    }
  };

  const info = specialtyInfo[doctor.specialty as keyof typeof specialtyInfo] || {
    fullDescription: doctor.description,
    education: "Información no disponible",
    certifications: [],
    treatments: []
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            Perfil Médico
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Doctor Image and Basic Info */}
          <div className="text-center">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-white shadow-medical mb-4"
            />
            {doctor.onlineAvailable && (
              <span className="online-badge mb-4 inline-block">
                Online Disponible
              </span>
            )}
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {doctor.name}
            </h3>
            <p className="text-primary font-semibold text-lg mb-2">
              {doctor.specialty}
            </p>
            <p className="text-muted-foreground mb-4">
              {doctor.experience}
            </p>

            {/* Stats */}
            <div className="flex justify-center items-center gap-6 mb-6 text-sm">
              <div className="flex items-center">
                <Star className="w-5 h-5 text-yellow-500 mr-1" />
                <span className="font-semibold">{doctor.rating}</span>
              </div>
              <div className="flex items-center">
                <Users2 className="w-5 h-5 text-muted-foreground mr-1" />
                <span>{doctor.patients}+ pacientes</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {doctor.onlineAvailable ? (
                <Button 
                  onClick={onScheduleAppointment}
                  className="w-full btn-medical"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Sacar Turno Online
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  className="w-full btn-outline-medical"
                  disabled
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Solo presencial
                </Button>
              )}
              <Button 
                variant="outline"
                className="w-full btn-outline-medical"
              >
                <Phone className="w-4 h-4 mr-2" />
                Contactar por teléfono
              </Button>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                <Award className="w-5 h-5 text-primary mr-2" />
                Sobre el profesional
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {info.fullDescription}
              </p>
            </div>

            {/* Education */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                Formación Académica
              </h4>
              <p className="text-muted-foreground">
                {info.education}
              </p>
            </div>

            {/* Certifications */}
            {info.certifications.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">
                  Certificaciones
                </h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {info.certifications.map((cert, index) => (
                    <li key={index}>{cert}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Treatments */}
            {info.treatments.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">
                  Tratamientos y Servicios
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {info.treatments.map((treatment, index) => (
                    <div key={index} className="flex items-center text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      <span className="text-sm">{treatment}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Schedule Info */}
            <div className="bg-muted/30 rounded-xl p-4">
              <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                <Clock className="w-5 h-5 text-primary mr-2" />
                Horarios de Atención
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground">Consulta Presencial</p>
                  <p>Lunes a Viernes: 8:00 - 18:00</p>
                  <p>Sábados: 8:00 - 12:00</p>
                </div>
                {doctor.onlineAvailable && (
                  <div>
                    <p className="font-medium text-foreground">Consulta Online</p>
                    <p>Lunes a Viernes: 9:00 - 17:00</p>
                    <p>Disponibilidad inmediata</p>
                  </div>
                )}
              </div>
            </div>

            {/* Location */}
            <div className="bg-muted/30 rounded-xl p-4">
              <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                <MapPin className="w-5 h-5 text-primary mr-2" />
                Ubicación
              </h4>
              <p className="text-muted-foreground">
                Clínica UME - Av. San Martín 1245<br />
                Presidencia Roque Sáenz Peña, Chaco
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DoctorProfileModal;