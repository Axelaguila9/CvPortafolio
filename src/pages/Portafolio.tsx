import Harman from '../image/Portafolio/Harman.png';
import Hortifrut from '../image/Portafolio/Hortifrut.png';
import Tecnm from '../image/Portafolio/Tecnm.png';
import Avo from '../image/Portafolio/Avoped.png';

function Portafolio() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <div>
        <p className="text-white text-4xl">PORTAFOLIO</p>
        <div className="w-16 sm:w-20 md:w-24 h-1 bg-white mt-2"></div>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-8 lg:gap-16">
        {/* Cuadro 1 */}
        <div className="relative w-96 h-96 mx-auto overflow-hidden bg-white/80 rounded-3xl border-2 hover:bg-white hover:border-[#007BFF] flex items-center justify-center group">
            <img 
                src={Hortifrut} 
                alt="Descripción" 
                className="w-full h-full object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-black/70 text-white py-6 px-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <p className="font-medium text-xl">HORTIFRUT</p>
                <p className="font-medium text-gray-400">Supervisor de Turno</p>
            </div>
        </div>

        {/* Cuadro 2 */}
        <div className="relative w-96 h-96 mx-auto overflow-hidden bg-white/80 rounded-3xl border-2 hover:bg-white hover:border-[#007BFF] flex items-center justify-center group">
            <img 
                src={Harman} 
                alt="Descripción" 
                className="w-full h-full object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-black/70 text-white py-6 px-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <p className="font-medium text-xl">HARMAN DE MEXICO</p>
                <p className="font-medium text-gray-400">Desarrollador de Software Jr. (Practicante) | Finanzas</p>
            </div>
        </div>

        {/* Cuadro 3 */}
        <div className="relative w-96 h-96 mx-auto overflow-hidden bg-white/80 rounded-3xl border-2 hover:bg-white hover:border-[#007BFF] flex items-center justify-center group">
            <img 
                src={Tecnm} 
                alt="Descripción" 
                className="w-full h-full object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-black/70 text-white py-6 px-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <p className="font-medium text-xl">TECNM TACAMBARO</p>
                <p className="font-medium text-gray-400">Administrador Web Institucional</p>
            </div>
        </div>

        {/* Cuadro 4 */}
        <div className="relative w-96 h-96 mx-auto overflow-hidden bg-white/80 rounded-3xl border-2 hover:bg-white hover:border-[#007BFF] flex items-center justify-center group">
            <img 
                src={Avo} 
                alt="Descripción" 
                className="w-full h-full object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-black/70 text-white py-6 px-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <p className="font-medium text-xl">COMERCIALIZADORA AVOPED</p>
                <p className="font-medium text-gray-400">Auxiliar Administrativo y Desarrollador de Sistemas</p>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Portafolio;