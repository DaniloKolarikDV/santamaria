import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Star, Award, Users2, Filter } from 'lucide-react';
import DoctorProfileModal from './DoctorProfileModal';
import doctorMartinez from '@/assets/doctor-martinez.jpg';
import doctorLopez from '@/assets/doctor-lopez.jpg';
import doctorRodriguez from '@/assets/doctor-rodriguez.jpg';
import doctorGarcia from '@/assets/doctor-garcia.jpg';
import doctorFernandez from '@/assets/doctor-fernandez.jpg';

const DoctorsSection = () => {
  const [filter, setFilter] = useState('todos'); // 'todos', 'online', 'especialidad'

  const doctors = [
    {
      id: 1,
      name: "Dr. Juan Martínez",
      specialty: "Cardiología",
      experience: "15 años de experiencia",
      description: "Especialista en cardiología con 15 años de experiencia. Atención personalizada y seguimiento continuo.",
      image: doctorMartinez,
      onlineAvailable: true,
      rating: 4.9,
      patients: 850
    },
    {
      id: 2,
      name: "Dra. María López",
      specialty: "Pediatría",
      experience: "12 años de experiencia",
      description: "Pediatra dedicada al cuidado integral de niños y adolescentes. Atención cálida y profesional.",
      image: doctorLopez,
      onlineAvailable: true,
      rating: 4.8,
      patients: 1200
    },
    {
      id: 3,
      name: "Dr. Carlos Rodríguez",
      specialty: "Traumatología",
      experience: "18 años de experiencia",
      description: "Especialista en traumatología y ortopedia. Tratamiento integral de lesiones deportivas.",
      image: doctorRodriguez,
      onlineAvailable: false,
      rating: 4.7,
      patients: 650
    },
    {
      id: 4,
      name: "Dra. Ana García",
      specialty: "Ginecología",
      experience: "10 años de experiencia",
      description: "Ginecóloga especializada en salud integral de la mujer. Atención empática y profesional.",
      image: doctorGarcia,
      onlineAvailable: false,
      rating: 4.9,
      patients: 900
    },
    {
      id: 5,
      name: "Dr. Luis Fernández",
      specialty: "Clínica Médica",
      experience: "20 años de experiencia",
      description: "Médico clínico con amplia experiencia en medicina general y preventiva.",
      image: doctorFernandez,
      onlineAvailable: false,
      rating: 4.6,
      patients: 1100
    }
  ];

  const onlineDoctors = doctors.filter(doctor => doctor.onlineAvailable);
  const filteredDoctors = filter === 'online' ? onlineDoctors : doctors;

  const scrollToTurnos = () => {
    const element = document.getElementById('turnos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="medicos" className="py-20 bg-gradient-to-b from-muted/30 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nuestro Equipo Médico
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-lg text-muted-foreground mb-6">
            <span className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              {onlineDoctors.length} médicos disponibles para turnos online
            </span>
            <span className="hidden sm:block">|</span>
            <span>{doctors.length} profesionales en nuestra clínica</span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button
            variant={filter === 'todos' ? 'default' : 'outline'}
            onClick={() => setFilter('todos')}
            className={filter === 'todos' ? 'btn-medical' : 'btn-outline-medical'}
          >
            <Users2 className="w-4 h-4 mr-2" />
            Todos ({doctors.length})
          </Button>
          <Button
            variant={filter === 'online' ? 'default' : 'outline'}
            onClick={() => setFilter('online')}
            className={filter === 'online' ? 'btn-medical' : 'btn-outline-medical'}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Con turno online ({onlineDoctors.length})
          </Button>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="card-doctor">
              {/* Doctor Image */}
              <div className="relative mb-6">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white shadow-medical"
                />
                {doctor.onlineAvailable && (
                  <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-2">
                    <span className="online-badge">
                      Online Disponible
                    </span>
                  </div>
                )}
              </div>

              {/* Doctor Info */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {doctor.name}
                </h3>
                <p className="text-primary font-semibold mb-2">
                  {doctor.specialty}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  {doctor.experience}
                </p>
                <p className="text-sm text-muted-foreground mb-6 px-2">
                  {doctor.description}
                </p>

                {/* Stats */}
                <div className="flex justify-center items-center gap-4 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 mr-1" />
                    <span>{doctor.rating}</span>
                  </div>
                  <div className="flex items-center">
                    <Users2 className="w-4 h-4 text-muted-foreground mr-1" />
                    <span>{doctor.patients}+ pacientes</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  {doctor.onlineAvailable ? (
                    <Button 
                      onClick={scrollToTurnos}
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
                  <DoctorProfileModal doctor={doctor} onScheduleAppointment={scrollToTurnos}>
                    <Button 
                      variant="ghost" 
                      className="w-full text-primary hover:text-primary hover:bg-primary/10"
                    >
                      Ver perfil completo
                    </Button>
                  </DoctorProfileModal>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="card-medical max-w-2xl mx-auto bg-gradient-to-r from-primary/5 to-secondary/5">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              ¿Listo para agendar tu consulta?
            </h3>
            <p className="text-muted-foreground mb-6">
              Nuestros médicos con turnos online están disponibles para atenderte de forma rápida y segura.
            </p>
            <Button 
              onClick={scrollToTurnos}
              size="lg"
              className="btn-medical"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Reservar Turno Ahora
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;