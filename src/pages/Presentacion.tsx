import { useState } from 'react';
import { FaLinkedin, FaGithub, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import TextType from '../components/TextType';
import carlosaguila from '../image/carlosaguila.jpeg';

function Presentacion() {
  return (
    <div className="max-w-6xl w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center px-4 py-8 md:py-0 relative">
      {/* Blob decorativo de fondo */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-[#007BFF] rounded-full blur-3xl opacity-20 pointer-events-none"></div>
      
      {/* Imagen - Primero en móvil */}
      <div className="flex justify-center md:justify-end items-center order-1 md:order-2">
        <div className="relative">
          <img 
            src={carlosaguila}
            alt="Carlos Axel"
            className="w-48 h-48 sm:w-56 sm:h-56 md:w-80 md:h-80 rounded-full object-cover shadow-2xl hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Contenido de texto */}
      <div className="text-white text-center md:text-left order-2 md:order-1">
        <p className="text-base md:text-lg text-[#94A3B8]">Hola, mi nombre es</p>
        <h1 className="mt-4 md:mt-6 text-4xl sm:text-5xl md:text-6xl font-bold">
          Carlos <span className="text-[#007BFF]">Axel</span>
        </h1>
        <p className="mt-4 md:mt-6 text-lg sm:text-xl md:text-2xl text-[#F8FAFC] min-h-[60px] md:min-h-[80px]">
          <TextType 
            text={["Desarrollador de Soluciones", "Analista de Procesos", "Supervisor de Operaciones"]}
            typingSpeed={80}
            deletingSpeed={100}
            pauseDuration={2400}
            showCursor
            cursorCharacter="|"
            cursorClassName="ml-1"
            loop
          />
        </p>
        
        {/* Iconos Sociales - Visible en todas las pantallas */}
        <div className="mt-2 md:mt- flex justify-center md:justify-start items-center space-x-3">
          {[
            { icon: FaLinkedin, url: "https://www.linkedin.com/in/axel-aguila-125712323/", color: "hover:text-blue-500" },
            { icon: FaGithub, url: "https://github.com/Axelaguila9", color: "hover:text-gray-300" },
            { icon: SiGmail, url: "mailto:axelaguila015@gmail.com", color: "hover:text-red-500" },
            { icon: FaInstagram, url: "https://www.instagram.com/axel_aguila9/", color: "hover:text-pink-500" },
            { icon: FaWhatsapp, url: "https://wa.me/524591047332", color: "hover:text-green-500" }
          ].map((social, index) => (
            <a 
              key={index}
              href={social.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`p-2 rounded-full bg-white/5 text-white ${social.color} transition-all duration-300 hover:scale-110 hover:bg-white/10`}
            >
              <social.icon size={18} />
            </a>
          ))}
        </div>

        {/* Botón de descarga de CV */}
        <div className='mt-8 md:mt-12 flex justify-center md:justify-start'>
          <a 
            href="/cv.pdf" 
            download="Carlos_Axel_CV.pdf"
            className="inline-block px-6 py-3 bg-[#0A0A0A] border-2 border-[#007BFF] text-white text-sm md:text-base rounded-full hover:bg-[#007BFF] transition-colors duration-300 cursor-pointer"
          >
            Descargar CV
          </a>
        </div>
      </div>
    </div>
  );
}

export default Presentacion;