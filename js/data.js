// Datos centralizados del portafolio de Ian Reyes.
// Todo el contenido, la vista CV y el buscador del bot leen de esta única fuente.
(function (global) {
    'use strict';

    const profile = {
        name: 'Ian Reyes',
        fullName: 'Ian Reyes Tlatelpa',
        role: 'Analista de TI · Redes, Seguridad Física y Ciberseguridad',
        headline: 'Soporte corporativo, infraestructura de redes, CCTV/control de acceso y ciberseguridad práctica',
        availability: 'Disponible para oportunidades presenciales, híbridas o remotas',
        email: 'zomboy327@gmail.com',
        phoneDisplay: '56-4115-2535',
        phoneHref: '+525641152535',
        whatsappUrl: 'https://wa.me/525641152535',
        linkedinUrl: 'https://www.linkedin.com/in/ian-reyes-tlatelpa-4295a2204',
        linkedinLabel: 'linkedin.com/in/ian-reyes-tlatelpa-4295a2204',
        githubUrl: 'https://github.com/sku201',
        githubLabel: 'github.com/sku201',
        highlights: [
            'Experiencia en soporte TI corporativo, Google Workspace, Microsoft 365 y sistemas POS/biométricos',
            'Especialista en seguridad electrónica (Hikvision HCSA, Honeywell, Axis, Avigilon ACM) y fibra óptica',
            'Formación práctica en ciberseguridad (TryHackMe Cyber Security 101 & Pre Security, Google) e IA local'
        ]
    };

    // Tarjetas principales alrededor del bot (3 izquierda, 3 derecha en escritorio)
    const cards = [
        {
            id: 'experiencia',
            side: 'left',
            icon: '💼',
            title: 'Experiencia',
            desc: 'Trayectoria laboral y logros',
            botHint: 'Aquí puedes revisar mi trayectoria en Grupo Maya, GPO SIAYEC, SONDA y TELECO 💼',
            tourText: 'En Experiencia verás mis puestos en TI corporativo, seguridad electrónica, sistemas SAE en Metrobús y fibra óptica para TELMEX.'
        },
        {
            id: 'proyectos',
            side: 'left',
            icon: '🤖',
            title: 'Proyectos',
            desc: 'IA generativa y web estática',
            botHint: 'Explora mi estación AMD con ROCm/ComfyUI y proyectos web creados con IA 🤖',
            tourText: 'En Proyectos muestro implementaciones prácticas: mi estación local para IA generativa y desarrollos web sin dependencias externas.'
        },
        {
            id: 'academico',
            side: 'left',
            icon: '🚀',
            title: 'Formación',
            desc: 'Estudios y preparación técnica',
            botHint: 'Conoce mi TSU en Infraestructura de Redes Digitales (UTN) y formación continua 🚀',
            tourText: 'En Formación está mi TSU en Redes Digitales, Bachillerato en Informática y programas de Google, TryHackMe y TecNM.'
        },
        {
            id: 'habilidades',
            side: 'right',
            icon: '⚡',
            title: 'Habilidades',
            desc: 'Stack técnico y herramientas',
            botHint: 'Revisa mi stack técnico en redes, CCTV, SOC/Wireshark, Linux, SQL y soporte ⚡',
            tourText: 'En Habilidades agrupo mis competencias técnicas en Redes y CCTV, Ciberseguridad, Herramientas de administración y Soporte.'
        },
        {
            id: 'certificados',
            side: 'right',
            icon: '📜',
            title: 'Certificados',
            desc: 'TryHackMe · Google · Hikvision',
            botHint: 'Tengo 10 certificaciones verificables en Ciberseguridad, TI, CCTV e IA 📜',
            tourText: 'En Certificados puedes filtrar mis credenciales por área y verificar cada enlace oficial en TryHackMe, Coursera y TecNM.'
        },
        {
            id: 'contacto',
            side: 'right',
            icon: '📧',
            title: 'Contacto',
            desc: 'Email, WhatsApp y LinkedIn',
            botHint: '¿Listo para conectar? Aquí tienes acceso directo a correo, WhatsApp y LinkedIn 📧',
            tourText: 'En Contacto tienes enlaces directos para escribirme por correo, WhatsApp, llamada o revisar mi perfil de LinkedIn y GitHub.'
        }
    ];

    const sectionsData = {
        experiencia: {
            title: 'Experiencia Profesional',
            tabs: ['GRUPO MAYA', 'GPO SIAYEC', 'SONDA', 'TELECO'],
            content: {
                'GRUPO MAYA': `💼 <strong>Analista de TI</strong>
📍 Grupo Maya Protección Personal, Privada y Empresarial | Febrero - Junio 2026
<em>Soporte Corporativo e Infraestructura Tecnológica &amp; Gestión y Soporte de Sistemas de Negocio (Restaurante y POS)</em>

<strong>Soporte &amp; Identidades:</strong>
• Gestión y resolución de incidencias de software, hardware y conectividad (locales y remotas) mediante sistema de tickets
• Administración de identidades, altas/bajas y auditoría de accesos en Google Workspace y Microsoft 365

<strong>Infraestructura &amp; Biométricos:</strong>
• Despliegue de sistemas de videovigilancia Hikvision
• Control centralizado de accesos y asistencia mediante la plataforma BioTime de ZKTeco y enrolamiento biométrico

<strong>Sistemas POS &amp; Negocio:</strong>
• Administración integral del sistema ZETUS POS (control de accesos, menú digital y catálogo de productos)
• Atención a incidentes críticos del sistema de restaurante en modalidad presencial y remota

<strong>Gestión &amp; Documentación:</strong>
• Automatización del aprovisionamiento de hardware y políticas de seguridad
• Coordinación con proveedores de nivel 2 y estandarización de procesos mediante manuales técnicos`,

                'GPO SIAYEC': `💼 <strong>Ingeniero de Soporte en Seguridad Física</strong>
📍 GPO SIAYEC | Jul-2024 - Enero 2026

• Supervisión y ejecución de mantenimientos preventivos y correctivos in situ para sistemas de seguridad electrónica
• Soporte técnico especializado en equipos de videovigilancia de gama alta: Hikvision, Honeywell, Axis
• Implementación y soporte de sistemas de control de acceso Avigilon (ACM)
• Planeación de rutas de servicio y atención a incidencias, asegurando cumplimiento de SLAs
• Administración de plataformas de software de gestión de video (VMS) y control de accesos (ACM)`,

                'SONDA': `💼 <strong>Técnico en Sistemas y Redes</strong>
📍 SONDA | Marzo 2023 - Julio 2024 · Proyecto METROBUS

• Implementación y configuración de sistemas de videovigilancia móvil (SAE SONDA) en flota de autobuses del proyecto METROBUS (Volvo y Mercedes Benz)
• Aseguramiento de calidad (QA) validando instalación y comunicación de equipos con Centro de Control Operacional
• Mantenimiento preventivo y correctivo de sistemas a bordo
• Diagnóstico de fallos, reparación y sustitución de cableado y equipos dañados para minimizar tiempo de inactividad`,

                'TELECO': `💼 <strong>Técnico Instalador de Fibra Óptica</strong>
📍 TELECO (Afiliada a TELMEX) | 2021 - 2022

• Ejecuté instalaciones de Fibra Óptica en Red Principal y Secundaria para TELMEX, asegurando la correcta implementación de infraestructura de telecomunicaciones
• Realicé fusiones de empalmes en CEDOS y terminales especializadas: BMX-CORNING, GIKO ONU-IP65, HUAWEI, SAMSUNG (8 y 16 puertos), TYCO, OFDC-B8G y FLCO
• Interpreté y ejecuté planos para instalaciones aéreas y subterráneas siguiendo normativa TELMEX
• Migraciones de Cobre a Fibra Óptica, modernizando la red para mejorar calidad del servicio
• Realicé pruebas de medición con equipo OTDR, validando escalabilidad de potencia, detectando pérdidas e intermitencias en la red
• Gestioné visitas a Terminales de TELMEX para pruebas de certificación en distintos distritos`
            }
        },

        proyectos: {
            title: 'Proyectos Personales y Técnicos',
            tabs: ['Estación IA (AMD/ROCm)', 'Web con IA Generativa', 'Portafolio + Bot Local'],
            content: {
                'Estación IA (AMD/ROCm)': `🤖 <strong>Armado y Optimización de Estación de Trabajo AMD para IA Generativa</strong>
📌 Proyecto Independiente | 2025

Plataforma de Alto Rendimiento para Desarrollo de IA y Multimedia. Construí una estación de trabajo AMD optimizada para inteligencia artificial generativa, enfocada en workflows intensivos de Stable Diffusion y ComfyUI en entornos WSL2/ROCm.

<strong>⚙️ Especificaciones Técnicas:</strong>
• <strong>Motherboard:</strong> ASUS TUF Gaming B550M-Plus WiFi II (Chipset B550, AM4, PCIe 4.0, BIOS 3405, WiFi 6)
• <strong>Procesador:</strong> AMD Ryzen 7 5800X (8 núcleos/16 hilos, 4.7GHz boost, 105W TDP)
• <strong>Memoria RAM:</strong> 32GB DDR4 2666MHz dual channel (escalable a 128GB)
• <strong>Tarjeta Gráfica:</strong> AMD Radeon RX 7600 XT (8GB GDDR6 VRAM, PCIe 4.0, optimizada ROCm)
• <strong>Almacenamiento:</strong> Dual M.2 PCIe 4.0 para datasets de IA

<strong>🚀 Optimizaciones Específicas para IA:</strong>
• <strong>Pipeline de IA Local:</strong> Configuré ROCm en RX 7600 XT para Stable Diffusion nativo AMD, logrando renders 4K ~3x más rápidos vs CPU
• <strong>Memoria Optimizada:</strong> 32GB RAM + 8GB VRAM habilitan batch processing de +50 imágenes/hora en ComfyUI
• <strong>BIOS Empresarial:</strong> Activé Precision Boost Overdrive, Resizable BAR y XMP para máximo rendimiento en entrenamiento fino de modelos LoRA
• <strong>Entorno Híbrido:</strong> WSL2 + Windows 11 con drivers AMDVLK para flujos de trabajo híbridos IA/desktop

<div class="gallery-section">
    <h4 class="gallery-heading">📸 Flujos de Trabajo (clic para ampliar)</h4>
    <div class="gallery-grid">
        <figure class="gallery-item">
            <img src="img5.jpg" loading="lazy" alt="Workflow 1 - ComfyUI" class="lightbox-trigger" data-caption="Workflow en ComfyUI — Pipeline modular de generación">
            <figcaption>Workflow en ComfyUI</figcaption>
        </figure>
        <figure class="gallery-item">
            <img src="img2.jpg" loading="lazy" alt="Workflow 2 - ComfyUI" class="lightbox-trigger" data-caption="Workflow 2 - ComfyUI — Flujo avanzado con nodos de control">
            <figcaption>Workflow 2 - ComfyUI</figcaption>
        </figure>
    </div>
</div>

<div class="gallery-section">
    <h4 class="gallery-heading">🎨 Resultados Obtenidos (clic para ampliar)</h4>
    <div class="gallery-grid">
        <figure class="gallery-item">
            <img src="img3.jpg" loading="lazy" alt="Generación 4K - Retrato" class="lightbox-trigger" data-caption="Generación 4K - Retrato renderizado localmente con ROCm">
            <figcaption>Generación 4K - Retrato</figcaption>
        </figure>
        <figure class="gallery-item">
            <img src="img4.jpg" loading="lazy" alt="Edición automatizada con Inpainting" class="lightbox-trigger" data-caption="Edición automatizada (Inpainting / Cambio de prenda) para catálogo visual">
            <figcaption>Edición automatizada (Inpainting)</figcaption>
        </figure>
    </div>
</div>

<strong>📊 Resultados Cuantificables:</strong>
• Generación de videos IA completos (1080p@30fps) en minutos desde prompts textuales
• Entrenamiento LoRA personalizado en hardware local sin costos de nube`,

                'Web con IA Generativa': `🌐 <strong>Galaxy Nexus — Sitio Web Completo Creado con IA Generativa</strong>
📌 Proyecto Académico TecNM (INAR001-CPF) | 2026

Como parte del Curso Propedéutico en Inteligencia Artificial del Tecnológico Nacional de México, desarrollé un sitio web funcional de principio a fin utilizando ingeniería de prompts con IA generativa, integrando diseño visual, estructura semántica e interactividad.

<strong>Lo aplicado en este proyecto:</strong>
• Diseño espacial responsivo con CSS moderno y animaciones de alto contraste
• Ingeniería de prompts iterativa para estructuración, estilos y lógica JS
• Publicación directa en GitHub Pages como aplicación web estática sin backend

<div class="cta-inline-group">
    <a href="sitiowebconIAdesdeCero.html" target="_blank" rel="noopener noreferrer" class="btn-pill">🌐 Abrir sitio web creado con IA</a>
</div>`,

                'Portafolio + Bot Local': `🤖 <strong>Portafolio Profesional Interactivo con Asistente Guía Estático</strong>
📌 Arquitectura Web | GitHub Pages

Este mismo sitio web está diseñado para ofrecer una experiencia memorable a reclutadores y empresas, funcionando 100% del lado del cliente sin servidores ni APIs de pago.

<strong>Características técnicas destacadas:</strong>
• <strong>Motor de búsqueda local:</strong> Indexación automática del contenido en tiempo real con normalización, sinónimos y tolerancia a errores tipográficos
• <strong>Asistente 3D interactivo:</strong> Seguimiento de cursor, tour guiado por la interfaz y sugerencias contextuales
• <strong>Vista CV imprimible:</strong> Generación automática de currículum corporativo listo para exportar a PDF desde el navegador
• <strong>Cero dependencias externas:</strong> HTML5, CSS3 y JavaScript modular puro compatible con GitHub Pages`
            }
        },

        habilidades: {
            title: 'Habilidades Técnicas',
            tabs: ['Redes y CCTV', 'Ciberseguridad', 'Herramientas', 'Soporte'],
            content: {
                'Redes y CCTV': `⚡ <strong>Redes y Sistemas de Seguridad</strong>

• <strong>Infraestructura de Redes:</strong> Diseño, implementación y administración de redes de datos, cableado estructurado y configuración de equipos Cisco CCNA
• <strong>Sistemas de Videovigilancia (CCTV):</strong> Instalación, configuración y mantenimiento de equipos fijos y móviles. Marcas: Hikvision, Honeywell, Axis, StreaMax
• <strong>Sistemas de Control de Acceso:</strong> Implementación y soporte en plataformas Avigilon (ACM) y BioTime (ZKTeco)
• <strong>Redes Móviles y SAE:</strong> Instalación y mantenimiento de sistemas de ayuda al explotador en flotas de transporte público
• <strong>Fibra Óptica:</strong> Instalación, fusión de empalmes y certificación con equipo OTDR`,

                'Ciberseguridad': `🔐 <strong>Ciberseguridad</strong>

• <strong>Fundamentos:</strong> Principios de seguridad, ética profesional, responsabilidades del analista y bases de computación, sistemas operativos, redes y web (TryHackMe Pre Security)
• <strong>Enfoque Red Team y Blue Team:</strong> Práctica en escenarios reales ofensivos y defensivos (TryHackMe Cyber Security 101)
• <strong>Análisis de Tráfico de Red:</strong> Interpretación de protocolos, captura de paquetes con Wireshark y detección de anomalías
• <strong>Seguridad en Aplicaciones Web:</strong> Identificación de vulnerabilidades comunes y metodologías básicas de pentesting
• <strong>Operaciones de Seguridad (SOC):</strong> Análisis de logs, detección de amenazas, monitoreo de alertas y respuesta a incidentes
• <strong>Ataques de Contraseñas:</strong> Fuerza bruta, cracking y buenas prácticas de autenticación robusta
• <strong>Análisis de Malware (básico):</strong> Identificación de tipos y comportamiento, análisis estático y dinámico
• <strong>Investigación Forense Inicial:</strong> Uso de SIEM y análisis de artefactos en máquinas comprometidas
• <strong>Gestión de Riesgos:</strong> Identificación y evaluación en entornos cloud, implementación de controles y cumplimiento normativo (NIST, HIPAA, SOC)
• <strong>Sistemas Operativos:</strong> Línea de comandos y administración en Windows y Linux`,

                'Herramientas': `🛠️ <strong>Herramientas y Tecnologías</strong>

• <strong>Sistemas Operativos:</strong> Linux (administración básica, scripting Bash) y Windows
• <strong>Seguridad:</strong> SIEM, IDS, Wireshark
• <strong>Bases de datos:</strong> SQL para análisis de información
• <strong>Administración de identidades:</strong> Google Workspace y Microsoft 365
• <strong>Sistemas de negocio:</strong> ZETUS POS, BioTime (ZKTeco), plataformas VMS/ACM (Hikvision, Avigilon)
• <strong>Equipos especializados:</strong> OTDR, fusionadoras de fibra, analizadores de red
• <strong>IA y Multimedia local:</strong> ComfyUI, Stable Diffusion, ROCm en WSL2`,

                'Soporte': `🔧 <strong>Soporte Técnico y Mantenimiento</strong>

• <strong>Soporte TI:</strong> Diagnóstico y resolución de problemas en hardware, software, conectividad y sistemas POS mediante tickets
• <strong>Mantenimiento Preventivo y Correctivo:</strong> Planeación y ejecución de mantenimientos programados en campo y corporativo
• <strong>Control de Calidad (QA):</strong> Supervisión de instalaciones y validación de funcionamiento con centros de control
• <strong>Gestión de Proyectos en Campo:</strong> Planeación de rutas de servicio, coordinación con clientes/proveedores nivel 2 y cumplimiento de SLAs`
            }
        },

        academico: {
            title: 'Formación Académica',
            tabs: ['TSU', 'Bachillerato', 'Google IT', 'Ciberseguridad', 'IA TecNM'],
            content: {
                'TSU': `🚀 <strong>TSU en Infraestructura de Redes Digitales</strong>
Universidad Tecnológica de Nezahualcóyotl (UTN) | 2019 - 2021

Formación enfocada en diseño, implementación y administración de redes de datos, cableado estructurado y configuración de equipos de conectividad Cisco CCNA.`,

                'Bachillerato': `📊 <strong>Bachillerato Tecnológico en Informática</strong>
CETIS No. 37 | 2015 - 2018

Formación técnica en soporte técnico, desarrollo de software básico y administración de sistemas informáticos.`,

                'Google IT': `🔐 <strong>Soporte de Tecnologías de la Información - Google</strong>
2023

<a href="https://coursera.org/verify/professional-cert/VEGTEV26E2ET" target="_blank" rel="noopener noreferrer" class="btn-pill">🔗 Ver certificado</a>

Programa profesional que abarca fundamentos de soporte TI, administración de sistemas, redes, seguridad y resolución de problemas.`,

                'Ciberseguridad': `⚙️ <strong>Formación en Ciberseguridad</strong>
2024 - 2026

<strong>🎯 TryHackMe - Cyber Security 101 (SEC1)</strong>
Expedición: octubre 2026 | Vence: octubre 2029
Examen 100% práctico que combina habilidades ofensivas (Red Team) y defensivas (Blue Team): análisis de tráfico de red, seguridad web, operaciones SOC, ataques de contraseñas, análisis de malware y flujos investigativos con SIEM.
<a href="https://tryhackme.com/certificate/THM-NF7VH7FIRX" target="_blank" rel="noopener noreferrer" class="btn-pill">🔗 Ver certificado en TryHackMe</a>

<strong>🎯 TryHackMe - Pre Security (SEC0)</strong>
Expedición: junio 2026 | Vence: septiembre 2029
Fundamentos técnicos de computación, sistemas operativos (Linux y Windows), software, redes, funcionamiento de la web y principios básicos de ataque y defensa.
<a href="https://tryhackme.com/certificate/THM-BJN2HPJMPG" target="_blank" rel="noopener noreferrer" class="btn-pill">🔗 Ver certificado en TryHackMe</a>

<strong>📘 Google - Ciberseguridad (Coursera)</strong>
Fundamentos de ciberseguridad, gestión de riesgos y cumplimiento normativo (NIST, HIPAA), autenticación y control de accesos, detección y respuesta a incidentes. Uso práctico de herramientas SIEM, IDS, Wireshark, Python, Bash y SQL.`,

                'IA TecNM': `🤖 <strong>Curso Propedéutico en Inteligencia Artificial</strong>
Tecnológico Nacional de México (TecNM) | 2026

<a href="https://mooc.tecnm.mx/certificates/117dddae76be4dc0b4c5f6bb8efe0d08" target="_blank" rel="noopener noreferrer" class="btn-pill">🔗 Ver certificado oficial</a>

<strong>Curso MOOC con clave INAR001-CPF que abarca:</strong>
• Fundamentos teóricos y prácticos de Inteligencia Artificial
• Diferencias entre IA Generativa (creación de contenido) e IA No Generativa (análisis y predicción)
• Aplicaciones en la vida real y casos de estudio
• Desarrollo de proyectos prácticos con herramientas de IA

<strong>🎯 Proyecto destacado:</strong> Desarrollé un sitio web completo utilizando IA generativa mediante prompts.
<a href="sitiowebconIAdesdeCero.html" target="_blank" rel="noopener noreferrer" class="btn-pill">🌐 Ver sitio web creado con IA</a>`
            }
        },

        certificados: {
            title: 'Certificados Profesionales',
            isFilterableCards: true,
            categories: [
                { id: 'all', label: 'Todos (10)' },
                { id: 'ciberseguridad', label: 'Ciberseguridad' },
                { id: 'redes', label: 'TI, Redes y CCTV' },
                { id: 'ia', label: 'Inteligencia Artificial' }
            ],
            items: [
                {
                    tab: 'Cyber Security 101',
                    category: 'ciberseguridad',
                    issuer: 'TryHackMe',
                    date: 'Octubre 2026 · Vence Oct 2029',
                    credentialId: 'THM-NF7VH7FIRX',
                    url: 'https://tryhackme.com/certificate/THM-NF7VH7FIRX',
                    linkLabel: 'Ver certificado en TryHackMe',
                    summary: 'Certificación 100% práctica (sin opción múltiple) que valida habilidades ofensivas (Red Team) y defensivas (Blue Team): sistemas Windows/Linux, análisis de tráfico, seguridad web, SOC, contraseñas, análisis de malware y flujos con SIEM.',
                    bullets: [
                        'Fundamentos de sistemas operativos: arquitectura y línea de comandos en Windows y Linux',
                        'Análisis de tráfico de red: protocolos, captura de paquetes y anomalías',
                        'Seguridad web, operaciones SOC, SIEM y respuesta a incidentes',
                        'Ataques de contraseñas y análisis básico de malware'
                    ]
                },
                {
                    tab: 'Pre Security',
                    category: 'ciberseguridad',
                    issuer: 'TryHackMe',
                    date: 'Junio 2026 · Vence Sep 2029',
                    credentialId: 'THM-BJN2HPJMPG',
                    url: 'https://tryhackme.com/certificate/THM-BJN2HPJMPG',
                    linkLabel: 'Ver certificado en TryHackMe',
                    summary: 'Certificación práctica que valida los fundamentos técnicos de seguridad informática mediante escenarios reales.',
                    bullets: [
                        'Computación, sistemas operativos (Linux/Windows) e introducción a Python, JavaScript y SQL',
                        'Fundamentos de redes: modelo OSI, paquetes y comunicación entre dispositivos',
                        'Funcionamiento de la Web (DNS, HTTP, cliente-servidor) y principios de ataque/defensa'
                    ]
                },
                {
                    tab: 'Hikvision HCSA',
                    category: 'redes',
                    issuer: 'Hikvision · Grupo Siayec',
                    date: 'Válido hasta Junio 2027',
                    credentialId: 'HCSA-062025-0052-06-1366',
                    url: '',
                    linkLabel: '',
                    summary: 'Hikvision Certified Security Associate (HCSA-CCTV). Certificación oficial en soluciones de videovigilancia y protocolos de red.',
                    bullets: [
                        'Sistemas de videovigilancia CCTV y configuración de equipos Hikvision',
                        'Diseño de soluciones de seguridad, instalación y mantenimiento',
                        'Protocolos de red para videovigilancia'
                    ]
                },
                {
                    tab: 'Google Soporte TI',
                    category: 'redes',
                    issuer: 'Google / Coursera',
                    date: '17 de junio de 2023',
                    credentialId: 'VEGTEV26E2ET',
                    url: 'https://coursera.org/verify/professional-cert/VEGTEV26E2ET',
                    linkLabel: 'Ver certificado en Coursera',
                    summary: 'Certificado Profesional de Soporte de Tecnologías de la Información (5 cursos).',
                    bullets: [
                        'Asistencia técnica, bits y bytes de redes informáticas y administración de sistemas',
                        'Linux, Windows, resolución de problemas y defensa contra amenazas digitales'
                    ]
                },
                {
                    tab: 'IA TecNM',
                    category: 'ia',
                    issuer: 'TecNM (MOOC)',
                    date: '20 de enero de 2026',
                    credentialId: 'INAR001-CPF',
                    url: 'https://mooc.tecnm.mx/certificates/117dddae76be4dc0b4c5f6bb8efe0d08',
                    linkLabel: 'Ver certificado TecNM',
                    extraLinkUrl: 'sitiowebconIAdesdeCero.html',
                    extraLinkLabel: '🌐 Ver sitio web creado con IA',
                    summary: 'Curso Propedéutico en Inteligencia Artificial del Tecnológico Nacional de México.',
                    bullets: [
                        'Fundamentos de IA, IA Generativa vs IA No Generativa, ética y aplicaciones prácticas',
                        'Proyecto destacado: sitio web completo desarrollado desde cero mediante prompts'
                    ]
                },
                {
                    tab: 'Detección y Respuesta',
                    category: 'ciberseguridad',
                    issuer: 'Google / Coursera',
                    date: 'Programa Ciberseguridad Google',
                    credentialId: 'M0ZKXMS9W45P',
                    url: 'https://coursera.org/verify/M0ZKXMS9W45P',
                    linkLabel: 'Ver certificado en Coursera',
                    summary: 'Haz sonar la alarma: Detección y respuesta a incidentes.',
                    bullets: [
                        'Caza de amenazas, monitoreo continuo y gestión de incidentes SIEM',
                        'Análisis de redes TCP/IP, protocolos y documentación técnica'
                    ]
                },
                {
                    tab: 'Redes y Comunicaciones Seguras',
                    category: 'ciberseguridad',
                    issuer: 'Google / Coursera',
                    date: '16 de febrero de 2025',
                    credentialId: '',
                    url: 'https://coursera.org/share/6e3775e4c995df0c96bec400c9e63403',
                    linkLabel: 'Ver certificado en Coursera',
                    summary: 'Protección de redes, análisis de tráfico y arquitecturas seguras.',
                    bullets: [
                        'Protocolos de red y comunicaciones seguras, análisis de tráfico con Wireshark',
                        'Configuración de firewalls, VPNs, segmentación de red y Zero Trust'
                    ]
                },
                {
                    tab: 'Herramientas: Linux y SQL',
                    category: 'ciberseguridad',
                    issuer: 'Google / Coursera',
                    date: '26 de septiembre de 2024',
                    credentialId: '',
                    url: 'https://coursera.org/share/d75ba4babd8a7935e10b097a472aceb5',
                    linkLabel: 'Ver certificado en Coursera',
                    summary: 'Herramientas del oficio para análisis de seguridad y gestión de accesos.',
                    bullets: [
                        'Línea de comandos Linux, consultas SQL, gestión de identidades (IAM)',
                        'Cifrado, protección de datos, clasificación de activos y DLP'
                    ]
                },
                {
                    tab: 'Gestión de Riesgos y Cumplimiento',
                    category: 'ciberseguridad',
                    issuer: 'Google / Coursera',
                    date: '11 de agosto de 2024',
                    credentialId: '',
                    url: 'https://coursera.org/share/2ffdbb92681a77d026f528c03724b178',
                    linkLabel: 'Ver certificado en Coursera',
                    summary: 'Identificación de riesgos, controles de seguridad y marcos normativos.',
                    bullets: [
                        'Marcos de cumplimiento: NIST, HIPAA, SOC',
                        'Evaluación de riesgos y controles de seguridad en entornos cloud'
                    ]
                },
                {
                    tab: 'Fundamentos de Ciberseguridad',
                    category: 'ciberseguridad',
                    issuer: 'Google / Coursera',
                    date: '8 de junio de 2024',
                    credentialId: '',
                    url: 'https://coursera.org/share/bf62495a541a6be50b8890d29c6648cb',
                    linkLabel: 'Ver certificado en Coursera',
                    summary: 'Bases de inteligencia de amenazas, ética, SIEM y respuesta a incidentes.',
                    bullets: [
                        'Análisis de ciberamenazas, controles y ética en seguridad',
                        'Fundamentos de SIEM, respuesta a incidentes y consultas SQL'
                    ]
                }
            ],
            tabs: [
                'Cyber Security 101',
                'Pre Security',
                'Hikvision HCSA',
                'Google Soporte TI',
                'IA TecNM',
                'Detección y Respuesta',
                'Redes y Comunicaciones Seguras',
                'Herramientas: Linux y SQL',
                'Gestión de Riesgos y Cumplimiento',
                'Fundamentos de Ciberseguridad'
            ],
            content: {}
        },

        contacto: {
            title: 'Información de Contacto',
            tabs: ['Contacto', 'Disponibilidad'],
            content: {
                'Contacto': `📧 <strong>Email:</strong> <a href="mailto:zomboy327@gmail.com" class="inline-link">zomboy327@gmail.com</a> <button type="button" class="btn-mini js-copy-email" data-copy="zomboy327@gmail.com">📋 Copiar</button>

📱 <strong>Teléfono / WhatsApp:</strong> <a href="tel:+525641152535" class="inline-link">56-4115-2535</a> · <a href="https://wa.me/525641152535" target="_blank" rel="noopener noreferrer" class="btn-pill">💬 Abrir WhatsApp</a>

💼 <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/ian-reyes-tlatelpa-4295a2204" target="_blank" rel="noopener noreferrer" class="inline-link">linkedin.com/in/ian-reyes-tlatelpa-4295a2204</a>

🐙 <strong>GitHub:</strong> <a href="https://github.com/sku201" target="_blank" rel="noopener noreferrer" class="inline-link">github.com/sku201</a>`,

                'Disponibilidad': `🌟 <strong>¡Conectemos!</strong>

Estoy disponible para aportar valor en posiciones de:
• Analista / Soporte Técnico TI Corporativo (Google Workspace, M365, POS, tickets)
• Instalación, mantenimiento y QA en Redes y Fibra Óptica
• Ingeniería / Soporte en Sistemas de Seguridad Física (CCTV, VMS, Avigilon ACM, BioTime)
• Ciberseguridad nivel inicial / Analista SOC Junior

📌 <strong>Modalidad:</strong> Presencial, híbrida o remota.
📱 Respuesta rápida por WhatsApp, llamada o correo electrónico.`
            }
        }
    };

    // Generar content plano para cada certificado para que el indexador del bot lo use sin duplicar datos
    sectionsData.certificados.items.forEach(item => {
        const lines = [
            `${item.tab} (${item.issuer})`,
            `Fecha: ${item.date}`,
            item.credentialId ? `ID de credencial: ${item.credentialId}` : '',
            item.summary,
            ...item.bullets.map(b => `• ${b}`)
        ].filter(Boolean);
        sectionsData.certificados.content[item.tab] = lines.join('\n');
    });

    global.PortfolioData = {
        profile,
        cards,
        sectionsData
    };
})(window);
