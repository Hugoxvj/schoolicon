// script.js
// Simulación de base de datos
const database = {
    usuarios: {
        alumno: {
            id: 1,
            nombre: "Carlos Méndez",
            rol: "alumno",
            email: "carlos.mendez@escuela.edu",
            telefono: "+52 55 1234 5678",
            grupo: "3°A",
            matricula: "2023001"
        },
        maestro: {
            id: 2,
            nombre: "Prof. Ana López",
            rol: "maestro",
            email: "ana.lopez@escuela.edu",
            telefono: "+52 55 8765 4321",
            departamento: "Matemáticas",
            especialidad: "Álgebra y Cálculo"
        },
        director: {
            id: 3,
            nombre: "Dr. Roberto Silva",
            rol: "director",
            email: "roberto.silva@escuela.edu",
            telefono: "+52 55 5555 5555",
            departamento: "Dirección General"
        }
    },
    
    materias: [
        { id: 1, nombre: "Matemáticas", maestro: "Prof. Ana López", horario: "Lun y Mié 8:00-9:30" },
        { id: 2, nombre: "Español", maestro: "Prof. María García", horario: "Mar y Jue 10:00-11:30" },
        { id: 3, nombre: "Ciencias", maestro: "Prof. Carlos Ruiz", horario: "Lun y Vie 9:30-11:00" },
        { id: 4, nombre: "Historia", maestro: "Prof. Laura Martínez", horario: "Mar y Vie 8:00-9:30" },
        { id: 5, nombre: "Inglés", maestro: "Prof. David Brown", horario: "Mié y Jue 11:00-12:30" }
    ],
    
    calificaciones: [
        { id: 1, alumnoId: 1, materiaId: 1, periodo: "Primer Parcial", calificacion: 8.5, fecha: "2024-03-15" },
        { id: 2, alumnoId: 1, materiaId: 1, periodo: "Segundo Parcial", calificacion: 9.0, fecha: "2024-04-20" },
        { id: 3, alumnoId: 1, materiaId: 2, periodo: "Primer Parcial", calificacion: 7.8, fecha: "2024-03-16" },
        { id: 4, alumnoId: 1, materiaId: 3, periodo: "Primer Parcial", calificacion: 8.9, fecha: "2024-03-17" },
        { id: 5, alumnoId: 1, materiaId: 4, periodo: "Primer Parcial", calificacion: 9.2, fecha: "2024-03-18" }
    ],
    
    tareas: [
        { id: 1, materiaId: 1, titulo: "Ejercicios de Álgebra", descripcion: "Resolver los problemas de la página 45", fechaEntrega: "2024-05-10", estado: "pendiente" },
        { id: 2, materiaId: 2, titulo: "Análisis Literario", descripcion: "Analizar el poema 'A Roosevelt' de Rubén Darío", fechaEntrega: "2024-05-12", estado: "entregado" },
        { id: 3, materiaId: 3, titulo: "Proyecto Científico", descripcion: "Experimento sobre reacciones químicas", fechaEntrega: "2024-05-15", estado: "pendiente" }
    ],
    
    avisos: [
        { id: 1, titulo: "Suspensión de Clases", contenido: "El próximo viernes no habrá clases por mantenimiento", fecha: "2024-05-03", prioridad: "alta" },
        { id: 2, titulo: "Concurso de Matemáticas", contenido: "Inscripciones abiertas para el concurso anual", fecha: "2024-05-05", prioridad: "media" },
        { id: 3, titulo: "Entrega de Boleta", contenido: "La entrega de boletas será el 20 de mayo", fecha: "2024-05-01", prioridad: "alta" }
    ],
    
    mensajes: [
        { id: 1, de: "Prof. Ana López", para: "Carlos Méndez", asunto: "Sobre tu tarea", contenido: "Tu última tarea fue excelente, sigue así.", fecha: "2024-04-28", leido: true },
        { id: 2, de: "Coordinación", para: "Todos", asunto: "Recordatorio importante", contenido: "No olviden traer su material para el laboratorio.", fecha: "2024-04-29", leido: false }
    ]
};

// Estado global de la aplicación
let currentUser = null;
let currentScreen = 'loginScreen';
let screenHistory = [];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    updateClock();
    setInterval(updateClock, 60000);
});

// Función para actualizar el reloj
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('clock').textContent = timeString;
}

// Función de login
function loginAs(rol) {
    currentUser = database.usuarios[rol];
    
    // Actualizar información en el header
    document.getElementById('studentName').textContent = currentUser.nombre;
    document.getElementById('studentInfo').textContent = 
        currentUser.rol === 'alumno' ? `Estudiante - ${currentUser.grupo}` : 
        currentUser.rol === 'maestro' ? `Maestro - ${currentUser.departamento}` : 
        'Director';
    
    // Generar menú según el rol
    generateMenuForRole(currentUser.rol);
    
    // Mostrar pantalla principal y navegación
    navigateTo('mainScreen');
    document.getElementById('bottomNav').style.display = 'flex';
    
    // Mostrar notificación de bienvenida
    showToast(`Bienvenido/a ${currentUser.nombre}`, 'success');
}

// Generar menú según el rol del usuario
function generateMenuForRole(rol) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    const menuItems = getMenuItemsForRole(rol);
    
    menuItems.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-card';
        menuCard.onclick = () => navigateTo(item.screen);
        
        menuCard.innerHTML = `
            <div class="menu-icon" style="background: ${item.color}">
                <i class="${item.icon}"></i>
            </div>
            <div class="menu-title">${item.title}</div>
            <div class="menu-desc">${item.desc}</div>
        `;
        
        menuGrid.appendChild(menuCard);
    });
}

// Obtener elementos del menú según el rol
function getMenuItemsForRole(rol) {
    const commonItems = [
        { title: 'Calificaciones', desc: 'Consulta tus calificaciones', icon: 'fas fa-chart-line', color: 'linear-gradient(135deg, #667eea, #764ba2)', screen: 'gradesScreen' },
        { title: 'Horario', desc: 'Revisa tu horario de clases', icon: 'fas fa-calendar-alt', color: 'linear-gradient(135deg, #f093fb, #f5576c)', screen: 'scheduleScreen' },
        { title: 'Mensajes', desc: 'Revisa tus mensajes', icon: 'fas fa-envelope', color: 'linear-gradient(135deg, #4facfe, #00f2fe)', screen: 'messagesScreen' }
    ];
    
    if (rol === 'alumno') {
        return [
            ...commonItems,
            { title: 'Tareas', desc: 'Revisa tus tareas pendientes', icon: 'fas fa-tasks', color: 'linear-gradient(135deg, #43e97b, #38f9d7)', screen: 'tasksScreen' },
            { title: 'Avisos', desc: 'Avisos y notificaciones', icon: 'fas fa-bullhorn', color: 'linear-gradient(135deg, #fa709a, #fee140)', screen: 'noticesScreen' }
        ];
    } else if (rol === 'maestro') {
        return [
            ...commonItems,
            { title: 'Gestionar Calificaciones', desc: 'Calificar a los alumnos', icon: 'fas fa-edit', color: 'linear-gradient(135deg, #ff9a9e, #fecfef)', screen: 'manageGradesScreen' },
            { title: 'Crear Tarea', desc: 'Asignar nueva tarea', icon: 'fas fa-plus-circle', color: 'linear-gradient(135deg, #a8edea, #fed6e3)', screen: 'createTaskScreen' },
            { title: 'Reportes', desc: 'Generar reportes de clase', icon: 'fas fa-chart-bar', color: 'linear-gradient(135deg, #d299c2, #fef9d7)', screen: 'reportsScreen' }
        ];
    } else if (rol === 'director') {
        return [
            ...commonItems,
            { title: 'Gestionar Calificaciones', desc: 'Ver todas las calificaciones', icon: 'fas fa-edit', color: 'linear-gradient(135deg, #ff9a9e, #fecfef)', screen: 'manageGradesScreen' },
            { title: 'Crear Tarea', desc: 'Asignar nueva tarea', icon: 'fas fa-plus-circle', color: 'linear-gradient(135deg, #a8edea, #fed6e3)', screen: 'createTaskScreen' },
            { title: 'Reportes', desc: 'Reportes generales', icon: 'fas fa-chart-bar', color: 'linear-gradient(135deg, #d299c2, #fef9d7)', screen: 'reportsScreen' },
            { title: 'Avisos', desc: 'Gestionar avisos', icon: 'fas fa-bullhorn', color: 'linear-gradient(135deg, #fa709a, #fee140)', screen: 'noticesScreen' }
        ];
    }
    
    return commonItems;
}

// Navegación entre pantallas
function navigateTo(screenId) {
    // Guardar la pantalla actual en el historial
    if (currentScreen && currentScreen !== 'loginScreen') {
        screenHistory.push(currentScreen);
    }
    
    // Ocultar todas las pantallas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Mostrar la pantalla solicitada
    document.getElementById(screenId).classList.add('active');
    currentScreen = screenId;
    
    // Cargar contenido específico de la pantalla
    loadScreenContent(screenId);
}

// Función para retroceder
function goBack() {
    if (screenHistory.length > 0) {
        const previousScreen = screenHistory.pop();
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(previousScreen).classList.add('active');
        currentScreen = previousScreen;
        loadScreenContent(previousScreen);
    }
}

// Cargar contenido específico de cada pantalla
function loadScreenContent(screenId) {
    switch(screenId) {
        case 'gradesScreen':
            loadGradesContent();
            break;
        case 'tasksScreen':
            loadTasksContent();
            break;
        case 'noticesScreen':
            loadNoticesContent();
            break;
        case 'reportsScreen':
            loadReportsContent();
            break;
        case 'scheduleScreen':
            loadScheduleContent();
            break;
        case 'profileScreen':
            loadProfileContent();
            break;
        case 'manageGradesScreen':
            loadManageGradesContent();
            break;
        case 'createTaskScreen':
            loadCreateTaskContent();
            break;
        case 'messagesScreen':
            loadMessagesContent();
            break;
    }
}

// Cargar contenido de calificaciones
function loadGradesContent() {
    const content = document.getElementById('gradesContent');
    
    if (currentUser.rol === 'alumno') {
        // Calificaciones para alumno
        const alumnoCalificaciones = database.calificaciones.filter(c => c.alumnoId === currentUser.id);
        const materiasConCalificaciones = {};
        
        // Agrupar calificaciones por materia
        alumnoCalificaciones.forEach(cal => {
            if (!materiasConCalificaciones[cal.materiaId]) {
                materiasConCalificaciones[cal.materiaId] = [];
            }
            materiasConCalificaciones[cal.materiaId].push(cal);
        });
        
        // Calcular promedio general
        const promedioGeneral = alumnoCalificaciones.length > 0 ? 
            (alumnoCalificaciones.reduce((sum, cal) => sum + cal.calificacion, 0) / alumnoCalificaciones.length).toFixed(1) : 'N/A';
        
        content.innerHTML = `
            <div class="average-card">
                <div class="average-label">Promedio General</div>
                <div class="average-value">${promedioGeneral}</div>
                <div class="average-status">${getStatusFromAverage(promedioGeneral)}</div>
            </div>
            
            ${Object.keys(materiasConCalificaciones).map(materiaId => {
                const materia = database.materias.find(m => m.id === parseInt(materiaId));
                const calificaciones = materiasConCalificaciones[materiaId];
                const promedioMateria = (calificaciones.reduce((sum, cal) => sum + cal.calificacion, 0) / calificaciones.length).toFixed(1);
                
                return `
                    <div class="card">
                        <div class="grade-header">
                            <div class="subject-name">${materia.nombre}</div>
                            <div class="grade-average">${promedioMateria}</div>
                        </div>
                        <div class="grade-details">
                            ${calificaciones.map(cal => `
                                <div class="grade-row">
                                    <div>${cal.periodo}</div>
                                    <div class="grade-value-small">${cal.calificacion}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }).join('')}
        `;
    } else {
        // Para maestros y directores, mostrar estadísticas
        content.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-chart-line"></i>
                <p>Estadísticas de Calificaciones</p>
                <small>Vista general de las calificaciones del instituto</small>
            </div>
            
            <div class="card">
                <h3>Resumen por Materia</h3>
                ${database.materias.map(materia => {
                    const calificacionesMateria = database.calificaciones.filter(c => c.materiaId === materia.id);
                    const promedio = calificacionesMateria.length > 0 ? 
                        (calificacionesMateria.reduce((sum, cal) => sum + cal.calificacion, 0) / calificacionesMateria.length).toFixed(1) : 'N/A';
                    
                    return `
                        <div class="grade-row">
                            <div>${materia.nombre}</div>
                            <div class="grade-value-small">${promedio}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
}

// Cargar contenido de tareas
function loadTasksContent() {
    const content = document.getElementById('tasksContent');
    
    if (currentUser.rol === 'alumno') {
        content.innerHTML = `
            ${database.tareas.map(tarea => {
                const materia = database.materias.find(m => m.id === tarea.materiaId);
                const estadoClass = tarea.estado === 'entregado' ? 'success' : 'warning';
                
                return `
                    <div class="card">
                        <div class="grade-header">
                            <div class="subject-name">${materia.nombre}</div>
                            <div style="color: ${tarea.estado === 'entregado' ? '#00f2c3' : '#ffd93d'}; font-weight: 600;">
                                ${tarea.estado === 'entregado' ? 'Entregado' : 'Pendiente'}
                            </div>
                        </div>
                        <h3>${tarea.titulo}</h3>
                        <p>${tarea.descripcion}</p>
                        <div class="grade-row">
                            <div>Fecha de entrega:</div>
                            <div>${formatDate(tarea.fechaEntrega)}</div>
                        </div>
                        ${tarea.estado === 'pendiente' ? `
                            <button class="btn-primary" style="margin-top: 15px;" onclick="markTaskAsDone(${tarea.id})">
                                <i class="fas fa-check"></i> Marcar como entregado
                            </button>
                        ` : ''}
                    </div>
                `;
            }).join('')}
        `;
    } else {
        content.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-tasks"></i>
                <p>Gestión de Tareas</p>
                <small>Desde aquí puedes crear y gestionar tareas para los alumnos</small>
            </div>
            <button class="btn-primary" onclick="navigateTo('createTaskScreen')">
                <i class="fas fa-plus"></i> Crear Nueva Tarea
            </button>
            
            <div style="margin-top: 20px;">
                <h3>Tareas Activas</h3>
                ${database.tareas.map(tarea => {
                    const materia = database.materias.find(m => m.id === tarea.materiaId);
                    return `
                        <div class="card">
                            <div class="grade-header">
                                <div class="subject-name">${materia.nombre}</div>
                                <div>${tarea.titulo}</div>
                            </div>
                            <p>${tarea.descripcion}</p>
                            <div class="grade-row">
                                <div>Fecha de entrega:</div>
                                <div>${formatDate(tarea.fechaEntrega)}</div>
                            </div>
                            <div class="grade-row">
                                <div>Estado:</div>
                                <div>${tarea.estado === 'entregado' ? 'Entregado' : 'Pendiente'}</div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
}

// Cargar contenido de avisos
function loadNoticesContent() {
    const content = document.getElementById('noticesContent');
    
    content.innerHTML = `
        ${database.avisos.map(aviso => {
            const prioridadClass = aviso.prioridad === 'alta' ? 'danger' : aviso.prioridad === 'media' ? 'warning' : 'info';
            
            return `
                <div class="card" style="border-left: 4px solid var(--${prioridadClass});">
                    <div class="grade-header">
                        <div class="subject-name">${aviso.titulo}</div>
                        <div style="font-size: 12px; color: var(--text-muted);">${formatDate(aviso.fecha)}</div>
                    </div>
                    <p>${aviso.contenido}</p>
                </div>
            `;
        }).join('')}
        
        ${currentUser.rol === 'director' ? `
            <button class="btn-primary" style="margin-top: 20px;" onclick="createNewNotice()">
                <i class="fas fa-plus"></i> Crear Nuevo Aviso
            </button>
        ` : ''}
    `;
}

// Cargar contenido de reportes
function loadReportsContent() {
    const content = document.getElementById('reportsContent');
    
    content.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-chart-bar"></i>
            <p>Reportes y Estadísticas</p>
            <small>Genera reportes detallados del rendimiento académico</small>
        </div>
        
        <div class="card">
            <h3>Reportes Disponibles</h3>
            <div style="display: flex; flex-direction: column; gap: 15px; margin-top: 20px;">
                <button class="btn-primary" onclick="generateReport('rendimiento')">
                    <i class="fas fa-chart-line"></i> Reporte de Rendimiento
                </button>
                <button class="btn-primary" onclick="generateReport('asistencia')">
                    <i class="fas fa-user-check"></i> Reporte de Asistencia
                </button>
                <button class="btn-primary" onclick="generateReport('tareas')">
                    <i class="fas fa-tasks"></i> Reporte de Tareas
                </button>
                ${currentUser.rol === 'director' ? `
                    <button class="btn-primary" onclick="generateReport('general')">
                        <i class="fas fa-school"></i> Reporte General del Instituto
                    </button>
                ` : ''}
            </div>
        </div>
    `;
}

// Cargar contenido de horario
function loadScheduleContent() {
    const content = document.getElementById('scheduleContent');
    
    content.innerHTML = `
        <div class="card">
            <h3>Horario de Clases</h3>
            ${database.materias.map(materia => `
                <div class="grade-row">
                    <div>
                        <strong>${materia.nombre}</strong><br>
                        <small>${materia.maestro}</small>
                    </div>
                    <div>${materia.horario}</div>
                </div>
            `).join('')}
        </div>
    `;
}

// Cargar contenido de perfil
function loadProfileContent() {
    const content = document.getElementById('profileContent');
    
    content.innerHTML = `
        <div class="profile-card">
            <div class="profile-photo">
                <i class="fas fa-user"></i>
            </div>
            <div class="profile-name">${currentUser.nombre}</div>
            <div class="profile-role">${getRoleDisplayName(currentUser.rol)}</div>
            
            <div class="profile-info">
                <div class="info-row">
                    <div class="info-label">
                        <i class="fas fa-envelope"></i> Email
                    </div>
                    <div class="info-value">${currentUser.email}</div>
                </div>
                
                <div class="info-row">
                    <div class="info-label">
                        <i class="fas fa-phone"></i> Teléfono
                    </div>
                    <div class="info-value">${currentUser.telefono}</div>
                </div>
                
                ${currentUser.rol === 'alumno' ? `
                    <div class="info-row">
                        <div class="info-label">
                            <i class="fas fa-users"></i> Grupo
                        </div>
                        <div class="info-value">${currentUser.grupo}</div>
                    </div>
                    
                    <div class="info-row">
                        <div class="info-label">
                            <i class="fas fa-id-card"></i> Matrícula
                        </div>
                        <div class="info-value">${currentUser.matricula}</div>
                    </div>
                ` : ''}
                
                ${currentUser.rol === 'maestro' ? `
                    <div class="info-row">
                        <div class="info-label">
                            <i class="fas fa-building"></i> Departamento
                        </div>
                        <div class="info-value">${currentUser.departamento}</div>
                    </div>
                    
                    <div class="info-row">
                        <div class="info-label">
                            <i class="fas fa-graduation-cap"></i> Especialidad
                        </div>
                        <div class="info-value">${currentUser.especialidad}</div>
                    </div>
                ` : ''}
                
                ${currentUser.rol === 'director' ? `
                    <div class="info-row">
                        <div class="info-label">
                            <i class="fas fa-building"></i> Departamento
                        </div>
                        <div class="info-value">${currentUser.departamento}</div>
                    </div>
                ` : ''}
            </div>
        </div>
        
        <button class="btn-secondary" style="margin-top: 20px; width: 100%;" onclick="logout()">
            <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
        </button>
    `;
}

// Cargar contenido de gestión de calificaciones
function loadManageGradesContent() {
    const content = document.getElementById('manageGradesContent');
    
    if (currentUser.rol === 'maestro') {
        content.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-edit"></i>
                <p>Gestión de Calificaciones</p>
                <small>Califica a tus alumnos en cada materia</small>
            </div>
            
            <div class="card">
                <h3>Mis Materias</h3>
                ${database.materias.filter(m => m.maestro === currentUser.nombre).map(materia => `
                    <div class="grade-row" style="cursor: pointer;" onclick="gradeStudentsForSubject(${materia.id})">
                        <div>${materia.nombre}</div>
                        <div><i class="fas fa-chevron-right"></i></div>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (currentUser.rol === 'director') {
        content.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-edit"></i>
                <p>Gestión de Calificaciones</p>
                <small>Consulta y gestiona todas las calificaciones</small>
            </div>
            
            <div class="card">
                <h3>Todas las Materias</h3>
                ${database.materias.map(materia => `
                    <div class="grade-row" style="cursor: pointer;" onclick="viewGradesForSubject(${materia.id})">
                        <div>${materia.nombre}</div>
                        <div><i class="fas fa-chevron-right"></i></div>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Cargar contenido de creación de tareas
function loadCreateTaskContent() {
    const content = document.getElementById('createTaskContent');
    
    content.innerHTML = `
        <div class="card">
            <h3>Crear Nueva Tarea</h3>
            
            <div class="input-group">
                <label class="input-label">Materia</label>
                <select id="taskSubject">
                    <option value="">Selecciona una materia</option>
                    ${database.materias.map(materia => `
                        <option value="${materia.id}">${materia.nombre}</option>
                    `).join('')}
                </select>
            </div>
            
            <div class="input-group">
                <label class="input-label">Título de la Tarea</label>
                <input type="text" id="taskTitle" placeholder="Ej: Ejercicios de Álgebra">
            </div>
            
            <div class="input-group">
                <label class="input-label">Descripción</label>
                <textarea id="taskDescription" placeholder="Describe la tarea en detalle..."></textarea>
            </div>
            
            <div class="input-group">
                <label class="input-label">Fecha de Entrega</label>
                <input type="date" id="taskDueDate">
            </div>
            
            <button class="btn-primary" onclick="createNewTask()">
                <i class="fas fa-plus"></i> Crear Tarea
            </button>
        </div>
    `;
}

// Cargar contenido de mensajes
function loadMessagesContent() {
    const content = document.getElementById('messagesContent');
    
    const userMessages = database.mensajes.filter(m => 
        m.para === currentUser.nombre || m.para === 'Todos'
    );
    
    content.innerHTML = `
        ${userMessages.length > 0 ? userMessages.map(mensaje => `
            <div class="message-item ${!mensaje.leido ? 'unread' : ''}">
                <div class="message-header">
                    <div class="message-from">${mensaje.de}</div>
                    <div class="message-date">${formatDate(mensaje.fecha)}</div>
                </div>
                <div class="message-subject" style="font-weight: 600; margin-bottom: 8px;">${mensaje.asunto}</div>
                <div class="message-text">${mensaje.contenido}</div>
            </div>
        `).join('') : `
            <div class="empty-state">
                <i class="fas fa-envelope"></i>
                <p>No tienes mensajes</p>
                <small>Los mensajes aparecerán aquí cuando los recibas</small>
            </div>
        `}
        
        ${currentUser.rol !== 'alumno' ? `
            <button class="btn-primary" style="margin-top: 20px;" onclick="composeNewMessage()">
                <i class="fas fa-pen"></i> Redactar Mensaje
            </button>
        ` : ''}
    `;
}

// Funciones auxiliares
function getStatusFromAverage(average) {
    if (average >= 9) return 'Excelente';
    if (average >= 8) return 'Muy Bueno';
    if (average >= 7) return 'Bueno';
    return 'Necesita Mejorar';
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

function getRoleDisplayName(rol) {
    const roles = {
        'alumno': 'Estudiante',
        'maestro': 'Maestro',
        'director': 'Director'
    };
    return roles[rol] || rol;
}

// Funciones de interacción
function markTaskAsDone(taskId) {
    const task = database.tareas.find(t => t.id === taskId);
    if (task) {
        task.estado = 'entregado';
        showToast('Tarea marcada como entregada', 'success');
        loadTasksContent(); // Recargar contenido
    }
}

function createNewNotice() {
    showToast('Función para crear avisos disponible próximamente', 'info');
}

function generateReport(type) {
    showToast(`Generando reporte de ${type}...`, 'info');
    // En una aplicación real, aquí se generaría y descargaría el reporte
}

function gradeStudentsForSubject(subjectId) {
    showToast(`Función de calificación para materia ${subjectId} disponible próximamente`, 'info');
}

function viewGradesForSubject(subjectId) {
    showToast(`Vista de calificaciones para materia ${subjectId} disponible próximamente`, 'info');
}

function createNewTask() {
    const subject = document.getElementById('taskSubject').value;
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const dueDate = document.getElementById('taskDueDate').value;
    
    if (!subject || !title || !description || !dueDate) {
        showToast('Por favor, completa todos los campos', 'error');
        return;
    }
    
    // En una aplicación real, aquí se enviaría la tarea a la base de datos
    showToast('Tarea creada exitosamente', 'success');
    
    // Limpiar formulario
    document.getElementById('taskSubject').value = '';
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDescription').value = '';
    document.getElementById('taskDueDate').value = '';
}

function composeNewMessage() {
    showToast('Función de redacción de mensajes disponible próximamente', 'info');
}

function logout() {
    currentUser = null;
    screenHistory = [];
    document.getElementById('bottomNav').style.display = 'none';
    navigateTo('loginScreen');
    showToast('Sesión cerrada exitosamente', 'info');
}

// Sistema de notificaciones Toast
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast';
    toast.classList.add(`toast-${type}`, 'show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Navegación inferior
function setActiveNav(index) {
    document.querySelectorAll('.nav-item').forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
}