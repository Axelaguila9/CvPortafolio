import TrofeosAxelaguila from '../image/TrofeosAxelaguila.jpeg';
import {GraduationCap, User} from 'lucide-react';

function Sobremi() {
  return (
    <div className="max-w-6xl w-full px-4 py-16">
      <div>
        <p className="text-white text-4xl">SOBRE MI  </p>
        <div className="w-16 sm:w-20 md:w-24 h-1 bg-white mt-2"></div>
      </div>
      {/* Grid de 3 columnas */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Tarjeta 1: Quien soy */}
        <div className="bg-[#007BFF]/5 text-white p-8 rounded-lg border-2 border-transparent hover:border-[#007BFF] transition-colors duration-300 flex flex-col justify-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center text-black shadow-lg transition-colors">
            <User size={20} className="md:w-5 md:h-5" />
            </div>
            <h2 className="text-2xl font-bold text-left">QUIEN SOY</h2>
          </div>
          <p className="mt-4 text-base text-justify">Ingeniero en Sistemas con experiencia en gestión, análisis y software. Mi enfoque es unir la tecnología con la operación para optimizar procesos y resolver problemas reales. Me apasiona aprender, innovar y optimizar procesos para que todo funcione mejor. Busco crear soluciones que den resultados, no solo cumplir tareas.</p>
        </div>

        {/* Tarjeta 2: Imagen */}
        <div className="bg-black rounded-lg overflow-hidden h-96">
          <img 
            src={TrofeosAxelaguila} 
            alt="Descripción de la imagen"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Tarjeta 3: Educación */}
        <div className="bg-[#007BFF]/5 text-white p-8 rounded-lg border-2 border-transparent hover:border-[#007BFF] transition-colors duration-300 flex flex-col justify-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center text-black shadow-lg transition-colors">
            <GraduationCap size={20} className="md:w-5 md:h-5" />
            </div>
            <h2 className="text-2xl font-bold text-left">MI EDUCACIÓN</h2>
          </div>
            <p className='mt-4 text-center -mx-8'>
              <span className='text-white text-lg tracking-[0.15em] md:text-xl'>Ingeniería en Sistemas Computacionales</span><br />
            </p>
            <p className='mt-6 text-center -mx-8'>
              <span className='text-gray-400 text-sm md:text-base'>Instituto Tecnologico Superior de Tacambaro</span><br />
              <span className='text-gray-400 text-sm md:text-base'>2020 - 2025</span>
            </p>
            <a 
              href="/ruta-a-tu-archivo.pdf" 
              target="_blank"
              className="mt-14 inline-block w-20 mx-auto px-6 py-3 bg-[#0A0A0A] border-2 border-[#007BFF] text-white text-sm text-center md:text-base rounded-full hover:bg-[#007BFF] transition-colors duration-300 cursor-pointer"
            >
            ver
            </a>
        </div>
      </div>

      {/* Tarjeta de Objetivo */}
      <div className="bg-[#007BFF]/5 text-white p-8 rounded-lg border-2 border-transparent hover:border-[#007BFF] transition-colors duration-300 flex flex-col justify-start">
        <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center text-black shadow-lg transition-colors">
        <User size={20} className="md:w-5 md:h-5" />
        </div>
        <h2 className="text-2xl font-bold text-left">MI OBJETIVO</h2>
        </div>
        <p className="mt-4 text-base text-justify">Soy un apasionado de la tecnología que disfruta diseñar software y mejorar cómo funcionan las cosas. Mi experiencia en supervisión y administración me enseñó que la mejor solución no es solo la que tiene buen código, sino la que realmente resuelve un problema. Busco un espacio donde pueda seguir aprendiendo, aportar mis ideas y ayudar a que los proyectos crezcan con soluciones creativas.</p>
      </div>
    </div>
  );
}

export default Sobremi;