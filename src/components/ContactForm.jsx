import React, { useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });

  const [errors, setErrors] = useState({});
  const [isFocused, setIsFocused] = useState({});

  // Validación de email
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpiar error del campo 
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Manejar focus
  const handleFocus = (field) => {
    setIsFocused(prev => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setIsFocused(prev => ({ ...prev, [field]: false }));
  };

  // Validar formulario
  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Por favor, ingresa un email válido';
    }

    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'El mensaje es obligatorio';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Simular envío del formulario
      console.log('Datos del formulario:', formData);
      
      // Mostrar mensaje de éxito 
      toast.success('¡Mensaje enviado! Te contactaré pronto.', {
        style: {
          background: '#10B981',
          color: 'white',
          borderRadius: '12px',
          border: '2px solid #059669'
        },
        iconTheme: {
          primary: 'white',
          secondary: '#10B981',
        },
      });
      
      // Resetear formulario
      setFormData({
        nombre: '',
        email: '',
        mensaje: ''
      });
    } else {
      toast.error('Por favor, completa todos los campos correctamente', {
        style: {
          background: '#EF4444',
          color: 'white',
          borderRadius: '12px',
          border: '2px solid #DC2626'
        }
      });
    }
  };

  // Verificar si el formulario es válido
  const isFormValid = formData.nombre.trim() && 
                     formData.email.trim() && 
                     isValidEmail(formData.email) && 
                     formData.mensaje.trim();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-3xl opacity-10 animate-pulse delay-500"></div>
      </div>

      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 5000,
        }}
      />
      
      <div className="relative max-w-md mx-auto">
        {/* Tarjeta principal */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="p-8">
            {/* Header*/}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-4 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
                Hablemos de tu proyecto
              </h2>
              <p className="text-gray-300 text-sm">
                Cuéntame tu idea y creemos algo increíble juntos
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Campo Nombre */}
              <div className="relative">
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-300 mb-2">
                  Tu Nombre
                </label>
                <div className={`relative transition-all duration-300 ${isFocused.nombre ? 'scale-105' : 'scale-100'}`}>
                  {/* Capa de efecto de fondo */}
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-sm transition-opacity duration-300 ${
                    isFocused.nombre ? 'opacity-100' : 'opacity-0'
                  } -z-10`}></div>
                  
                  {/* Input  */}
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    onFocus={() => handleFocus('nombre')}
                    onBlur={() => handleBlur('nombre')}
                    className={`w-full px-4 py-3 bg-white/5 border-2 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 relative z-10 ${
                      errors.nombre 
                        ? 'border-red-400/50 focus:border-red-400' 
                        : 'border-white/10 focus:border-purple-400'
                    }`}
                    placeholder="¿Cómo te llamas?"
                  />
                </div>
                {errors.nombre && (
                  <p className="mt-2 text-sm text-red-300 flex items-center animate-pulse">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.nombre}
                  </p>
                )}
              </div>

              {/* Campo Email */}
              <div className="relative">
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <div className={`relative transition-all duration-300 ${isFocused.email ? 'scale-105' : 'scale-100'}`}>
                  {/* Capa de efecto de fondo */}
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-sm transition-opacity duration-300 ${
                    isFocused.email ? 'opacity-100' : 'opacity-0'
                  } -z-10`}></div>
                  
                  {/* Input */}
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={() => handleBlur('email')}
                    className={`w-full px-4 py-3 bg-white/5 border-2 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 relative z-10 ${
                      errors.email 
                        ? 'border-red-400/50 focus:border-red-400' 
                        : 'border-white/10 focus:border-cyan-400'
                    }`}
                    placeholder="tu.email@creativo.com"
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-300 flex items-center animate-pulse">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Campo Mensaje*/}
              <div className="relative">
                <label htmlFor="mensaje" className="block text-sm font-medium text-gray-300 mb-2">
                  Tu Mensaje
                </label>
                <div className={`relative transition-all duration-300 ${isFocused.mensaje ? 'scale-105' : 'scale-100'}`}>
                  {/* Capa de efecto de fondo */}
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 blur-sm transition-opacity duration-300 ${
                    isFocused.mensaje ? 'opacity-100' : 'opacity-0'
                  } -z-10`}></div>
                  
                  {/* Textarea */}
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows="4"
                    value={formData.mensaje}
                    onChange={handleChange}
                    onFocus={() => handleFocus('mensaje')}
                    onBlur={() => handleBlur('mensaje')}
                    className={`w-full px-4 py-3 bg-white/5 border-2 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 resize-none relative z-10 ${
                      errors.mensaje 
                        ? 'border-red-400/50 focus:border-red-400' 
                        : 'border-white/10 focus:border-green-400'
                    }`}
                    placeholder="Descríbeme tu visión..."
                  />
                </div>
                {errors.mensaje && (
                  <p className="mt-2 text-sm text-red-300 flex items-center animate-pulse">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.mensaje}
                  </p>
                )}
              </div>

              {/* Botón de Enviar */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`w-full py-4 px-6 rounded-xl font-bold text-white transition-all duration-500 transform ${
                    isFormValid
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-2xl hover:shadow-purple-500/25 hover:scale-105 active:scale-95'
                      : 'bg-gray-600 cursor-not-allowed opacity-50'
                  } relative overflow-hidden group`}
                >
                 
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  <span className="relative flex items-center justify-center">
                    {isFormValid ? (
                      <>
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Enviar Mensaje
                      </>
                    ) : (
                      'Completa el formulario'
                    )}
                  </span>
                </button>
              </div>
            </form>

            {/* Footer*/}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center justify-center space-x-4 text-gray-400 text-sm">
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  +504 9894-5678
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  CarlostechDesign.com
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">
            CarlosTech © {new Date().getFullYear()} - Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;