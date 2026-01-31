import { useState } from 'react';
import IntersHarman from '../image/inters_harman.png';
import PrimerTec from '../image/tec.png';
//CERTIFICACIONES
import LogicaJavaScript from '../image/certificaciones/Logica _javascript.png';
import LogicaProgramacion from '../image/certificaciones/Logica_programacion.png';
import git from '../image/certificaciones/git.png';
import HTMLCSS from '../image/certificaciones/HTML&CSS.png';
import Ciberseguridad from '../image/certificaciones/Ciberseguridad.png';



// Componente Habilidades
function Habilidades() {
  const habilidades = [
  //Backend
    //Lenguajes
    { nombre: "Java", img: "https://cdn-icons-png.flaticon.com/512/226/226777.png" },
    { nombre: "PHP", img: "https://cdn.freebiesupply.com/logos/large/2x/php-logo-png-transparent.png" },
    { nombre: "JavaScript", img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
    { nombre: "TypeScript", img: "https://cdn.worldvectorlogo.com/logos/typescript.svg" },
    { nombre: "Node.js", img: "https://cdn.iconscout.com/icon/free/png-256/free-node-js-icon-svg-download-png-1174935.png" },
    //Frameworks
    { nombre: "Spring Boot", img: "https://confidence-tech.com/assets/images/stack/spring-icon-256x256-2efvkvky.png" },
    { nombre: "Symfony", img: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/symfony-icon.png" },
    //Lógica de Datos
    { nombre: "JPA", img: "https://dimitri.codes/logos/spring-data.png" },
    { nombre: "Doctrine", img: "https://cdn.freebiesupply.com/logos/large/2x/doctrine-logo-svg-vector.svg" },
    //Gestión de Dependencias
    { nombre: "Composer", img: "https://upload.wikimedia.org/wikipedia/commons/2/26/Logo-composer-transparent.png" },
  //Frontend & UI/UX
    //Librerías/Frameworks
    { nombre: "React.js", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/960px-React-icon.svg.png" },
    //Estilizado
    { nombre: "Tailwind", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/1280px-Tailwind_CSS_Logo.svg.png" },
    { nombre: "Bootstrap", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Bootstrap_logo.svg/1280px-Bootstrap_logo.svg.png" },
    { nombre: "CSS3", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/CSS3_logo.svg/960px-CSS3_logo.svg.png" },
    //Estructura
    { nombre: "HTML5", img: "https://cdn-icons-png.freepik.com/256/1051/1051277.png?semt=ais_white_label" },
    //Diseño
    { nombre: "Canva", img: "https://labelgrid.com/wp-content/uploads/2025/08/dsp-canva.svg" },
    { nombre: "Figma", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Figma-logo.svg/330px-Figma-logo.svg.png" },
  //Bases de Datos
    //Motores
    { nombre: "PostgreSQL", img: "https://www.svgrepo.com/show/303301/postgresql-logo.svg" },
    { nombre: "MySQL", img: "https://pngimg.com/d/mysql_PNG23.png" },
    { nombre: "MariaDB", img: "https://www.svgrepo.com/show/354037/mariadb-icon.svg" },
    //Herramientas de Gestión
    { nombre: "PgAdmin", img: "https://www.todopostgresql.com/wp-content/uploads/2018/08/cursoPgAdmin4.png" },
    { nombre: "MySQL Workbench.", img: "https://www.freepnglogos.com/uploads/logo-mysql-png/logo-mysql-how-setup-mysql-workbench-database-for-wordpress-20.png" },
  //Ecosistema Enterprise & ERP
    //ERP
    { nombre: "SAP", img: "https://cdn.iconscout.com/icon/free/png-256/free-sap-logo-icon-svg-download-png-2945134.png" },
    //Automatización
    { nombre: "Power Automate", img: "https://www.northware.mx/wp-content/uploads/2022/09/northware-microsoft-power-automate-logo.png" },
    //Entornos Locales
    { nombre: "Xampp", img: "https://upload.wikimedia.org/wikipedia/commons/d/dc/XAMPP_Logo.png" },
  //Herramientas de Desarrollo & DevOps
    //Control de Versiones
    { nombre: "Git", img: "https://www.svgrepo.com/show/303548/git-icon-logo.svg" },
    { nombre: "GitHub", img: "https://icones.pro/wp-content/uploads/2021/06/icone-github-noir.png" },
    //IDEs/Editores
    { nombre: "NetBeans IDE", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Apache_NetBeans_Logo.svg/500px-Apache_NetBeans_Logo.svg.png" },
    { nombre: "Eclipse", img: "https://cdn.freebiesupply.com/logos/large/2x/eclipse-11-logo-png-transparent.png" },
    //Pruebas de API
    { nombre: "Postman", img: "https://www.svgrepo.com/show/354202/postman-icon.svg" },
  //Gestión & Metodologías
    //Metodologías
    { nombre: "Scrum", img: "https://static.cdnlogo.com/logos/s/76/scrum.svg" },
    //Gestión de Proyectos
    { nombre: "Jira", img: "https://cdn-icons-png.flaticon.com/512/5968/5968875.png" },
    { nombre: "Atlassian Suite.", img: "https://companieslogo.com/img/orig/TEAM-ddb0dd07.png?t=1720244494" },
    //Productividad
    { nombre: "Office Suite", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Microsoft_Office_logo_%282013%E2%80%932019%29.svg/500px-Microsoft_Office_logo_%282013%E2%80%932019%29.svg.png" }
  ];

  return (
    <div className="flex justify-center -mt-2 px-8">
      <div className="grid grid-cols-7 gap-6 w-full max-w-7xl">
        {habilidades.map((h, i) => (
        <div key={i} className="aspect-square bg-[#007BFF]/5 border-2 border-transparent hover:border-[#007BFF] rounded-lg p-4 flex flex-col items-center justify-center group cursor-pointer relative overflow-hidden">
            <img src={h.img} alt={h.nombre} className="min-w-24 min-h-24  object-contain" />
            <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0A]/95 text-white text-center py-1 text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            {h.nombre}
            </div>
        </div>
        ))}
      </div>
    </div>
  );
}

// Componente Reconocimientos
function Reconocimientos() {
    const Reconocimientos = [
      { nombre: "Reconocimiento a Mejores Proyectos de Residencias Profesionales 2024-2025 en Harman de México.", img: IntersHarman },
      { nombre: "Reconocimiento al Mejor Promedio de la Generación [2020-2025] – TEC Tacámbaro.", img: PrimerTec},
    ];

  return (
    <div className="flex justify-center -mt-2 px-8">
      <div className="grid grid-cols-2 gap-6 w-full max-w-7xl">
        {Reconocimientos.map((h, i) => (
        <div key={i} className="aspect-square bg-[#007BFF]/5 border-2 border-transparent hover:border-[#007BFF] rounded-lg p-4 flex flex-col items-center justify-center group cursor-pointer relative overflow-hidden">
            <img src={h.img} alt={h.nombre} className="min-w-24 min-h-24  object-contain" />
            <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0A]/95 text-white text-center py-1 text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            {h.nombre}
            </div>
        </div>
        ))}
      </div>
    </div>
  );
}

// Componente Certificaciones
function Certificaciones() {
    const Certificaciones = [
      { nombre: "JavaScript", img: LogicaJavaScript, link: "https://app.aluracursos.com/certificate/Axelaguila47/logica-programacion-sumergete-programacion-javascript" },
      { nombre: "Logica Programacion", img: LogicaProgramacion, link: "https://app.aluracursos.com/user/Axelaguila47/course/logica-programacion-explorar-funciones-listas/certificate"},
      { nombre: "Git-Github", img: git, link: "https://app.aluracursos.com/certificate/Axelaguila47/git-github-repositorio-commit-versiones"},
      { nombre: "HTML-CSS", img: HTMLCSS, link: "https://app.aluracursos.com/user/Axelaguila47/course/html5-css3-avanzando-css/certificate"},
      { nombre: "Ciberseguridad", img: Ciberseguridad}
    ];

  return (
    <div className="flex justify-center -mt-2 px-8">
      <div className="grid grid-cols-4 gap-6 w-full max-w-7xl">
        {Certificaciones.map((h, i) => (
        <div 
          key={i} 
          className="aspect-square bg-[#007BFF]/5 border-2 border-transparent hover:border-[#007BFF] rounded-lg p-4 flex flex-col items-center justify-center group cursor-pointer relative overflow-hidden"
          onClick={() => h.link && window.open(h.link, '_blank')}
        >
            <img src={h.img} alt={h.nombre} className="min-w-24 min-h-24 object-contain" />
            <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0A]/95 text-white text-center py-1 text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            {h.nombre}
            </div>
        </div>
        ))}
      </div>
    </div>
  );
}

// Componente Principal Credenciales
function Credenciales() {
  const [activeTab, setActiveTab] = useState('habilidades');

  return (
    <div className="max-w-6xl w-full px-4 py-16">
      <div>
        <p className="text-white text-4xl">CREDENCIALES</p>
        <div className="w-16 sm:w-20 md:w-24 h-1 bg-white mt-2"></div>
      </div>
      {/* Botones - Sin fondo */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => setActiveTab('habilidades')}
            className={`w-full sm:w-auto px-6 py-3 rounded-full border-2 border-[#007BFF] font-semibold transition-all duration-300 ${
              activeTab === 'habilidades'
                ? 'bg-[#007BFF] text-white shadow-lg scale-105'
                : 'bg-[#0A0A0A] text-white hover:bg-[#007BFF]/20'
            }`}
          >
            HABILIDADES
          </button>
          
          <button
            onClick={() => setActiveTab('reconocimientos')}
            className={`w-full sm:w-auto px-6 py-3 rounded-full border-2 border-[#007BFF] font-semibold transition-all duration-300 ${
              activeTab === 'reconocimientos'
                ? 'bg-[#007BFF] text-white shadow-lg scale-105'
                : 'bg-[#0A0A0A] text-white hover:bg-[#007BFF]/20'
            }`}
          >
            RECONOCIMIENTOS
          </button>
          
          <button
            onClick={() => setActiveTab('certificaciones')}
            className={`w-full sm:w-auto px-6 py-3 rounded-full border-2 border-[#007BFF] font-semibold transition-all duration-300 ${
              activeTab === 'certificaciones'
                ? 'bg-[#007BFF] text-white shadow-lg scale-105'
                : 'bg-[#0A0A0A] text-white hover:bg-[#007BFF]/20'
            }`}
          >
            CERTIFICACIONES
          </button>
        </div>
      </div>

      {/* Panel de Contenido - Con fondo azul */}
      <div className="bg-[#007BFF]/5 text-white px-8 py-10 rounded-lg border-2 border-transparent hover:border-[#007BFF] transition-colors duration-300 flex flex-col justify-start">
        {activeTab === 'habilidades' && <Habilidades />}
        {activeTab === 'reconocimientos' && <Reconocimientos />}
        {activeTab === 'certificaciones' && <Certificaciones />}
      </div>
      
    </div>
  );
}

export default Credenciales;