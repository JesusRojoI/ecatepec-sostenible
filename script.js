document.addEventListener("DOMContentLoaded", () => {
  const enlaces = document.querySelectorAll("nav a");
  const contenedor = document.getElementById("contenido");

  // Función global para descargar el diagrama de Gantt
  window.descargarGantt = function() {
    // Crear un enlace temporal para descargar la imagen
    const link = document.createElement('a');
    link.href = 'imagenes/gantt.png';
    link.download = 'imagenes/gantt.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  const secciones = {
    principal: `
    <div style="text-align: center;">
      <h2>Bienvenido a Ecatepec Sostenible</h2>
      <img src="imagenes/ecatepec.svg" alt="Perfil Ecatepec Sostenible" style="width: 150px; height: 150px; border-radius: 50%; object-fit: cover; margin: 20px auto; border: 4px solid var(--verde-medio);">
      <p>Ecatepec sostenible es un proyecto que busca mejorar los índices medioambientales en el municipio de Ecatepec de Morelos a partir de la aplicación de las 3R's, reducción de la contaminación, cuidado de los recursos, entre otras acciones beneficiosas para nuestra comunidad y para nuestro planeta.</p>
      <br><br><h3>Elaborado por:</h3><p>Ibarra Marcos María Guadalupe</p>
    </div>
  `,
    metas: `
  <h2>Metas y Objetivos</h2><br>
  <p>El objetivo principal de Ecatepec Sostenible es fomentar la participación ciudadana en la conservación ambiental, promoviendo prácticas sostenibles como el reciclaje, el ahorro del agua y la reforestación de espacios urbanos.</p>
  
  <div class="acordeon">
    <div class="acordeon-item">
      <button class="acordeon-header">
      <span><img src="iconos/flag.svg" alt="Metas" style="width: 16px; height: 16px; margin-right: 8px; vertical-align: middle; filter: brightness(0) invert(1);"> Metas Principales</span>
      <span class="acordeon-icon">▼</span>
      </button>
      <div class="acordeon-content">
        <ul>
          <li><strong>Reducción de residuos:</strong> Disminuir la generación de residuos sólidos en un 30% para 2026 mediante campañas de concientización y programas de reciclaje comunitario.</li>
          <li><strong>Reforestación urbana:</strong> Plantar y mantener al menos 500 árboles nativos en áreas públicas, parques y camellones del municipio, priorizando especies adaptadas al clima local.</li>
          <li><strong>Educación ambiental:</strong> Implementar programas educativos en 20 escuelas locales, beneficiando a más de 5,000 estudiantes con talleres prácticos sobre sostenibilidad.</li>
        </ul>
      </div>
    </div>
    
    <div class="acordeon-item">
      <button class="acordeon-header">
      <span><img src="iconos/bullseye.svg" alt="Objetivos" style="width: 16px; height: 16px; margin-right: 8px; vertical-align: middle; filter: brightness(0) invert(1);"> Objetivos Estratégicos</span>
      <span class="acordeon-icon">▼</span>
      </button>
      <div class="acordeon-content">
        <ul>
          <li><strong>Conciencia ciudadana:</strong> Fomentar la conciencia ambiental a través de campañas mediáticas y eventos comunitarios que alcancen al menos al 40% de la población adulta del municipio.</li>
          <li><strong>Participación activa:</strong> Promover la participación ciudadana mediante la creación de 10 brigadas ecológicas y programas de voluntariado con al menos 200 participantes registrados.</li>
          <li><strong>Alianzas institucionales:</strong> Establecer convenios de colaboración con 5 instituciones educativas y 3 empresas locales para el desarrollo conjunto de proyectos sostenibles y medición de impacto.</li>
        </ul>
      </div>
    </div>
  </div>
`,
    plan: `
  <h2>Plan de Trabajo</h2><br>
  <p>El proyecto se desarrollará en tres fases principales: diagnóstico, implementación y evaluación.</p>
  
  <div class="tabla-container">
    <table class="tabla-plan">
      <thead>
        
      </thead>
      <tbody>
        <tr class="fase-header">
          <td colspan="6"><strong>Fase Inicial (21 días)</strong></td>
        </tr>
        <tr>
          <th>Actividades</th>
          <th>Tiempo total</th>
          <th>Inicio</th>
          <th>Conclusión</th>
          <th>Tareas</th>
          <th>Responsable</th>
        </tr>
        <tr>
          <td rowspan="3">Investigación</td>
          <td>7 días</td>
          <td>1/10/2025</td>
          <td>7/10/2025</td>
          <td>Tarea 1.1: Recopilar información sobre contaminación y parámetros medioambientales</td>
          <td>Yo misma</td>
        </tr>
        <tr>
          <td>5 días</td>
          <td>8/10/2025</td>
          <td>12/10/2025</td>
          <td>Tarea 1.2: Analizar información y establecer criterios base</td>
          <td>Yo misma</td>
        </tr>
        <tr>
          <td>4 días</td>
          <td>13/10/2025</td>
          <td>16/10/2025</td>
          <td>Tarea 1.3: Entrevistar vecinos sobre situación ambiental</td>
          <td>Yo misma</td>
        </tr>
        <tr>
          <td>Diseño del proyecto</td>
          <td>3 días</td>
          <td>17/10/2025</td>
          <td>19/10/2025</td>
          <td>Tarea 2.1: Definir objetivos y metas del proyecto</td>
          <td>Yo misma</td>
        </tr>
        <tr>
          <td>Diseño del proyecto</td>
          <td>2 días</td>
          <td>20/10/2025</td>
          <td>21/10/2025</td>
          <td>Tarea 2.2: Presentar boceto a vecinos para validación</td>
          <td>Yo misma</td>
        </tr>
        
        <tr class="fase-header">
          <td colspan="6"><strong>Fase de desarrollo (24 días)</strong></td>
        </tr>
        <tr>
          <th>Actividades</th>
          <th>Tiempo total</th>
          <th>Inicio</th>
          <th>Conclusión</th>
          <th>Tareas</th>
          <th>Responsable</th>
        </tr>
        <tr>
          <td rowspan="2">Reclutamiento</td>
          <td>6 días</td>
          <td>22/10/2025</td>
          <td>27/10/2025</td>
          <td>Tarea 3.1: Reclutar profesionistas y talentos</td>
          <td>Yo misma</td>
        </tr>
        <tr>
          <td>5 días</td>
          <td>28/10/2025</td>
          <td>1/11/2025</td>
          <td>Tarea 3.2: Reclutar voluntarios para acciones y redes</td>
          <td>Yo misma</td>
        </tr>
        <tr>
          <td rowspan="3">Aplicación del plan</td>
          <td>4 días</td>
          <td>2/11/2025</td>
          <td>5/11/2025</td>
          <td>Tarea 4.1: Crear agenda de trabajo</td>
          <td>Coordinadores</td>
        </tr>
        <tr>
          <td>5 días</td>
          <td>6/11/2025</td>
          <td>10/11/2025</td>
          <td>Tarea 4.2: Ejecutar agenda y establecer planes de contingencia</td>
          <td>Equipo técnico y voluntarios</td>
        </tr>
        <tr>
          <td>4 días</td>
          <td>11/11/2025</td>
          <td>14/11/2025</td>
          <td>Tarea 4.3: Reuniones semanales de avance</td>
          <td>Jefes de proyecto y vecinos</td>
        </tr>
        
        <tr class="fase-header">
          <td colspan="6"><strong>Fase consecución (21 días)</strong></td>
        </tr>
        <tr>
          <th>Actividades</th>
          <th>Tiempo total</th>
          <th>Inicio</th>
          <th>Conclusión</th>
          <th>Tareas</th>
          <th>Responsable</th>
        </tr>
        <tr>
          <td rowspan="2">Recopilación de resultados</td>
          <td>5 días</td>
          <td>15/11/2025</td>
          <td>19/11/2025</td>
          <td>Tarea 5.1: Entrevistar a la comunidad para evaluación</td>
          <td>Yo misma</td>
        </tr>
        <tr>
          <td>4 días</td>
          <td>20/11/2025</td>
          <td>23/11/2025</td>
          <td>Tarea 5.2: Comparar métricas medioambientales</td>
          <td>Analistas</td>
        </tr>
        <tr>
          <td rowspan="3">Cierre del proyecto</td>
          <td>4 días</td>
          <td>24/11/2025</td>
          <td>27/11/2025</td>
          <td>Tarea 5.3: Generar informe final y difundir resultados</td>
          <td>Community Manager</td>
        </tr>
        <tr>
          <td>3 días</td>
          <td>28/11/2025</td>
          <td>30/11/2025</td>
          <td>Tarea 5.4: Respaldar documentación y publicar en sitio público</td>
          <td>Yo misma</td>
        </tr>
        <tr>
          <td>5 días</td>
          <td>1/12/2025</td>
          <td>5/12/2025</td>
          <td>Tarea 5.5: Agradecer y reconocer al equipo</td>
          <td>Miembros del equipo</td>
        </tr>
      </tbody>
    </table>
  </div>  
`,
    gantt: `
  <h2>Diagrama de Gantt</h2><br>
  <p>A continuación se muestra el cronograma de actividades:</p>
  <img src="imagenes/gantt.png" alt="Diagrama de Gantt del proyecto" style="width:100%;border-radius:8px; margin:20px 0;">
  
  <div style="text-align: center; margin: 30px 0;">
    <button class="btn-descargar" onclick="descargarGantt()">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" style="display: block; margin: 0 auto 8px;">
        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
      </svg>
      Ver
    </button>
  </div>
`,
    contacto: `
  <h2>Contacto</h2><br>
  <p>
    <i class="bi bi-envelope" style="margin-right: 8px;"></i>
    <strong>Correo electrónico:</strong><br> 
    <a href="mailto:contacto@ecatepecsostenible.mx" style="color: var(--cafe); text-decoration: none;">
      contacto@ecatepecsostenible.mx
    </a>
  </p>
  
  <br>
  
  <p>
    <i class="bi bi-person-arms-up" style="margin-right: 8px;"></i>
    <strong>Redes sociales:</strong><br>
    <div style="display: flex; justify-content: center; gap: 15px; margin-top: 15px;">
      <a href="https://facebook.com/EcatepecSostenible" target="_blank" style="color: var(--cafe); text-decoration: none; font-size: 24px;">
        <i class="bi bi-facebook"></i>
      </a>
      <a href="https://wa.me/5215512345678" target="_blank" style="color: var(--cafe); text-decoration: none; font-size: 24px;">
        <i class="bi bi-whatsapp"></i>
      </a>
      <a href="https://t.me/EcatepecSostenible" target="_blank" style="color: var(--cafe); text-decoration: none; font-size: 24px;">
        <i class="bi bi-telegram"></i>
      </a>
      <a href="https://linkedin.com/company/ecatepec-sostenible" target="_blank" style="color: var(--cafe); text-decoration: none; font-size: 24px;">
        <i class="bi bi-linkedin"></i>
      </a>
    </div>
  </p>
`,
  };

  // Mostrar la primera sección por defecto
  contenedor.innerHTML = secciones.principal;

  // Función para manejar los acordeones usando event delegation
  function manejarAcordeones(e) {
    // Verificar si el click fue en un header de acordeón o dentro de él
    const header = e.target.closest('.acordeon-header');
    
    if (header) {
      e.preventDefault();
      const content = header.nextElementSibling;
      const isActive = content.classList.contains('active');
      
      // Cerrar todos los acordeones primero
      document.querySelectorAll('.acordeon-content').forEach(item => {
        item.classList.remove('active');
      });
      document.querySelectorAll('.acordeon-header').forEach(item => {
        item.classList.remove('active');
      });
      
      // Abrir el acordeón clickeado si no estaba activo
      if (!isActive) {
        content.classList.add('active');
        header.classList.add('active');
      }
    }
  }

  // Agregar event listener al contenedor principal (event delegation)
  contenedor.addEventListener('click', manejarAcordeones);

  // Manejar la navegación entre secciones
  enlaces.forEach(enlace => {
    enlace.addEventListener("click", e => {
      e.preventDefault();
      const seccion = enlace.getAttribute("data-section");

      // Actualizar clase activa del menú
      enlaces.forEach(l => l.classList.remove("active"));
      enlace.classList.add("active");

      // Cargar la sección correspondiente
      contenedor.innerHTML = secciones[seccion] || "<p>Sección no encontrada</p>";
    });
  });
});