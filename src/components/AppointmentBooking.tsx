import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, User, Users, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AppointmentBooking = () => {
  const [step, setStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isForSelf, setIsForSelf] = useState(true);
  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '',
    patientEmail: '',
    patientAge: '',
    reason: '',
    selfName: '',
    selfPhone: '',
    selfEmail: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const doctors = [
    {
      id: 'martinez',
      name: 'Dr. Juan Martínez',
      specialty: 'Cardiología',
      available: true
    },
    {
      id: 'lopez',
      name: 'Dra. María López',
      specialty: 'Pediatría',
      available: true
    }
  ];

  // Generate available dates from today to 2 weeks ahead
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Skip Sundays (day 0)
      if (date.getDay() !== 0) {
        const dateStr = date.toISOString().split('T')[0];
        const label = date.toLocaleDateString('es-AR', {
          weekday: 'short',
          day: '2-digit',
          month: 'short'
        }).replace(',', '');
        
        dates.push({
          date: dateStr,
          label: label.charAt(0).toUpperCase() + label.slice(1)
        });
      }
    }
    
    return dates;
  };

  const availableDates = generateAvailableDates();

  const availableTimes = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos requeridos.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.patientName || !formData.patientPhone) {
      toast({
        title: "Error", 
        description: "Por favor completa los datos del paciente.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitted(true);
    toast({
      title: "¡Turno reservado exitosamente!",
      description: "Te enviaremos un email de confirmación en breve.",
    });
  };

  const resetForm = () => {
    setStep(1);
    setSelectedDoctor('');
    setSelectedDate('');
    setSelectedTime('');
    setIsForSelf(true);
    setFormData({
      patientName: '',
      patientPhone: '',
      patientEmail: '',
      patientAge: '',
      reason: '',
      selfName: '',
      selfPhone: '',
      selfEmail: ''
    });
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <section id="turnos" className="py-20 bg-gradient-to-b from-white to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="card-medical bg-gradient-to-br from-success/5 to-success/10">
              <CardContent className="p-8">
                <CheckCircle className="w-16 h-16 text-success mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  ¡Turno Confirmado!
                </h2>
                <div className="bg-white rounded-xl p-6 mb-6 text-left">
                  <h3 className="font-semibold text-foreground mb-4">Detalles del turno:</h3>
                  <div className="space-y-2 text-sm">
                    <p><strong>Médico:</strong> {doctors.find(d => d.id === selectedDoctor)?.name}</p>
                    <p><strong>Especialidad:</strong> {doctors.find(d => d.id === selectedDoctor)?.specialty}</p>
                    <p><strong>Fecha:</strong> {availableDates.find(d => d.date === selectedDate)?.label}</p>
                    <p><strong>Hora:</strong> {selectedTime}</p>
                    <p><strong>Paciente:</strong> {formData.patientName}</p>
                    <p><strong>Teléfono:</strong> {formData.patientPhone}</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">
                  Te enviamos un email de confirmación con todos los detalles. 
                  Te recordaremos 24 horas antes de tu cita.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={resetForm} className="btn-medical">
                    Reservar Otro Turno
                  </Button>
                  <Button variant="outline" className="btn-outline-medical">
                    <Phone className="w-4 h-4 mr-2" />
                    Contactar Clínica
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="turnos" className="py-20 bg-gradient-to-b from-white to-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Sacar Turno Online
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Reservá tu consulta médica de forma rápida y sencilla
          </p>
        </div>

        {/* Progress Steps */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-4 mb-8">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step >= stepNumber 
                    ? 'bg-primary text-white' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 4 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step > stepNumber ? 'bg-primary' : 'bg-muted'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          
          <div className="flex justify-center text-sm text-muted-foreground">
            <span className={step >= 1 ? 'text-primary font-medium' : ''}>Médico</span>
            <span className="mx-4">→</span>
            <span className={step >= 2 ? 'text-primary font-medium' : ''}>Fecha y Hora</span>
            <span className="mx-4">→</span>
            <span className={step >= 3 ? 'text-primary font-medium' : ''}>Paciente</span>
            <span className="mx-4">→</span>
            <span className={step >= 4 ? 'text-primary font-medium' : ''}>Confirmar</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          {/* Step 1: Select Doctor */}
          {step === 1 && (
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2 text-primary" />
                  Seleccionar Médico
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {doctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      onClick={() => setSelectedDoctor(doctor.id)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-smooth ${
                        selectedDoctor === doctor.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                        <span className="online-badge">Online</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{doctor.specialty}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-6">
                  <Button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!selectedDoctor}
                    className="btn-medical"
                  >
                    Continuar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Select Date and Time */}
          {step === 2 && (
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-primary" />
                  Seleccionar Fecha y Hora
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Date Selection */}
                <div className="mb-6">
                  <Label className="text-base font-medium mb-3 block">Fecha disponible</Label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {availableDates.map((date) => (
                      <button
                        key={date.date}
                        type="button"
                        onClick={() => setSelectedDate(date.date)}
                        className={`p-3 rounded-xl border-2 text-sm font-medium transition-smooth ${
                          selectedDate === date.date
                            ? 'border-primary bg-primary text-white'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {date.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                {selectedDate && (
                  <div className="mb-6">
                    <Label className="text-base font-medium mb-3 block">Horarios disponibles</Label>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                      {availableTimes.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`p-3 rounded-xl border-2 text-sm font-medium transition-smooth ${
                            selectedTime === time
                              ? 'border-primary bg-primary text-white'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="btn-outline-medical"
                  >
                    Volver
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setStep(3)}
                    disabled={!selectedDate || !selectedTime}
                    className="btn-medical"
                  >
                    Continuar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Patient Information */}
          {step === 3 && (
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 mr-2 text-primary" />
                  Información del Paciente
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Is for self question */}
                <div className="mb-6">
                  <Label className="text-base font-medium mb-3 block">¿El turno es para usted?</Label>
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setIsForSelf(true)}
                      className={`px-6 py-3 rounded-xl border-2 transition-smooth ${
                        isForSelf
                          ? 'border-primary bg-primary text-white'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      Sí, para mí
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsForSelf(false)}
                      className={`px-6 py-3 rounded-xl border-2 transition-smooth ${
                        !isForSelf
                          ? 'border-primary bg-primary text-white'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      No, es para otra persona
                    </button>
                  </div>
                </div>

                {/* Patient Data */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <Label htmlFor="patientName">Nombre completo del paciente *</Label>
                    <Input
                      id="patientName"
                      value={formData.patientName}
                      onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="patientPhone">Teléfono del paciente *</Label>
                    <Input
                      id="patientPhone"
                      value={formData.patientPhone}
                      onChange={(e) => setFormData({...formData, patientPhone: e.target.value})}
                      className="mt-1"
                      required
                      placeholder="Ej: 3644-123456"
                    />
                  </div>
                  <div>
                    <Label htmlFor="patientEmail">Email del paciente</Label>
                    <Input
                      id="patientEmail"
                      type="email"
                      value={formData.patientEmail}
                      onChange={(e) => setFormData({...formData, patientEmail: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="patientAge">Edad del paciente</Label>
                    <Input
                      id="patientAge"
                      value={formData.patientAge}
                      onChange={(e) => setFormData({...formData, patientAge: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                </div>

                {/* If not for self, contact person data */}
                {!isForSelf && (
                  <div className="border-t pt-6 mb-6">
                    <h4 className="text-lg font-medium mb-4 text-foreground">Datos de contacto</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="selfName">Su nombre completo</Label>
                        <Input
                          id="selfName"
                          value={formData.selfName}
                          onChange={(e) => setFormData({...formData, selfName: e.target.value})}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="selfPhone">Su teléfono</Label>
                        <Input
                          id="selfPhone"
                          value={formData.selfPhone}
                          onChange={(e) => setFormData({...formData, selfPhone: e.target.value})}
                          className="mt-1"
                          placeholder="Ej: 3644-123456"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Reason */}
                <div className="mb-6">
                  <Label htmlFor="reason">Motivo de la consulta (opcional)</Label>
                  <textarea
                    id="reason"
                    value={formData.reason}
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                    className="mt-1 w-full p-3 border border-border rounded-lg resize-none h-20"
                    placeholder="Describa brevemente el motivo de la consulta..."
                  />
                </div>

                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="btn-outline-medical"
                  >
                    Volver
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setStep(4)}
                    className="btn-medical"
                  >
                    Revisar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Confirm */}
          {step === 4 && (
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-primary" />
                  Confirmar Turno
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-xl p-6 mb-6">
                  <h3 className="font-semibold text-foreground mb-4">Resumen del turno:</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Médico:</span>
                      <span className="font-medium">{doctors.find(d => d.id === selectedDoctor)?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Especialidad:</span>
                      <span className="font-medium">{doctors.find(d => d.id === selectedDoctor)?.specialty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fecha:</span>
                      <span className="font-medium">{availableDates.find(d => d.date === selectedDate)?.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Hora:</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Paciente:</span>
                      <span className="font-medium">{formData.patientName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Teléfono:</span>
                      <span className="font-medium">{formData.patientPhone}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-4 mb-6">
                  <p className="text-sm text-primary">
                    <strong>Importante:</strong> Te enviaremos un email de confirmación y te recordaremos 24 horas antes de tu cita.
                  </p>
                </div>

                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(3)}
                    className="btn-outline-medical"
                  >
                    Volver
                  </Button>
                  <Button
                    type="submit"
                    className="btn-medical"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Confirmar Turno
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </form>
      </div>
    </section>
  );
};

export default AppointmentBooking;