(function (global) {
    'use strict';

    const { profile, cards, sectionsData } = global.PortfolioData;
    const App = global.PortfolioApp;

    const botMessage = document.getElementById('botMessage');
    const botCheeks = document.getElementById('botCheeks');
    const pupils = {
        left: document.getElementById('pupilLeft'),
        right: document.getElementById('pupilRight')
    };

    const workspace = document.getElementById('workspace');
    const tourControls = document.getElementById('tourControls');
    const tourStepLabel = document.getElementById('tourStepLabel');
    const tourNextBtn = document.getElementById('tourNextBtn');
    const tourOpenBtn = document.getElementById('tourOpenBtn');
    const tourExitBtn = document.getElementById('tourExitBtn');
    const startTourBtn = document.getElementById('startTourBtn');

    const chatBox = document.getElementById('botChat');
    const toggleBtn = document.getElementById('chatToggle');
    const answerBox = document.getElementById('chatAnswer');
    const chatThread = document.getElementById('chatThread');
    const clearChatBtn = document.getElementById('chatClear');
    const closeChatBtn = document.getElementById('chatClose');
    const chipsBox = document.getElementById('chatChips');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');
    const mobileMQ = global.matchMedia('(max-width: 960px)');

    // ===== Mensajes rotativos del bot (sin pitidos automáticos) =====
    const IDLE_MESSAGES = [
        '¡Hola! 👋 Soy el asistente virtual de Ian. Pasa el cursor sobre cualquier tarjeta o inicia el tour.',
        '💼 Explora su trayectoria en soporte TI, seguridad electrónica, redes y fibra óptica.',
        '🤖 Revisa sus proyectos prácticos con IA generativa local (ROCm / ComfyUI) y desarrollo web.',
        '📜 10 certificaciones verificables en TryHackMe, Google, Hikvision y TecNM.',
        '📄 ¿Eres reclutador? Abre la "Vista CV / PDF" arriba o pregúntame lo que necesites.'
    ];
    let idleIdx = 0;
    let isHoveringCard = false;
    let tourIndex = -1;

    function showIdleMessage() {
        if (tourIndex >= 0 || isHoveringCard) return;
        App.setBotSpeech(IDLE_MESSAGES[idleIdx]);
    }

    setInterval(() => {
        if (tourIndex >= 0 || isHoveringCard) return;
        idleIdx = (idleIdx + 1) % IDLE_MESSAGES.length;
        showIdleMessage();
    }, 6500);

    document.addEventListener('bot:card-focus', (e) => {
        if (tourIndex >= 0) return;
        isHoveringCard = true;
        if (e.detail && e.detail.card) {
            App.setBotSpeech(e.detail.card.botHint);
        }
    });

    document.addEventListener('bot:card-blur', () => {
        isHoveringCard = false;
        if (tourIndex >= 0) return;
        showIdleMessage();
    });

    document.addEventListener('bot:restore-message', () => {
        if (tourIndex >= 0) {
            renderTourStep();
        } else {
            showIdleMessage();
        }
    });

    // ===== Tour guiado paso a paso =====
    function clearTourHighlight() {
        document.querySelectorAll('.option-card').forEach(c => c.classList.remove('is-tour-active'));
    }

    function renderTourStep() {
        if (tourIndex < 0 || tourIndex >= cards.length) return;
        const card = cards[tourIndex];
        clearTourHighlight();
        workspace.classList.add('is-touring');
        tourControls.classList.add('active');

        const el = document.querySelector(`.option-card[data-section="${card.id}"]`);
        if (el) {
            el.classList.add('is-tour-active');
            App.lookAtElement(el);
            if (mobileMQ.matches) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        tourStepLabel.textContent = `Paso ${tourIndex + 1}/${cards.length} · ${card.title}`;
        tourNextBtn.textContent = tourIndex === cards.length - 1 ? 'Finalizar ✓' : 'Siguiente →';
        App.setBotSpeech(card.tourText);
    }

    function startTour() {
        if (mobileMQ.matches && chatBox.classList.contains('open')) {
            setChatOpen(false);
        }
        tourIndex = 0;
        App.playTone(540, 0.08, 'sine');
        renderTourStep();
    }

    function stopTour() {
        tourIndex = -1;
        workspace.classList.remove('is-touring');
        tourControls.classList.remove('active');
        clearTourHighlight();
        App.resetPupils();
        App.setBotSpeech('¡Tour completado! Puedes abrir cualquier tarjeta o preguntarme aquí abajo. ✨', 3500);
    }

    if (startTourBtn) startTourBtn.addEventListener('click', startTour);
    if (tourNextBtn) {
        tourNextBtn.addEventListener('click', () => {
            App.playTone(620, 0.06, 'sine');
            if (tourIndex >= cards.length - 1) {
                stopTour();
            } else {
                tourIndex += 1;
                renderTourStep();
            }
        });
    }
    if (tourOpenBtn) {
        tourOpenBtn.addEventListener('click', () => {
            if (tourIndex >= 0 && cards[tourIndex]) {
                App.openModal(cards[tourIndex].id);
            }
        });
    }
    if (tourExitBtn) tourExitBtn.addEventListener('click', stopTour);

    // ===== Chat colapsable en móvil =====
    function setChatOpen(open) {
        chatBox.classList.toggle('open', open);
        toggleBtn.setAttribute('aria-expanded', String(open));
        toggleBtn.textContent = open ? '✕ Cerrar asistente' : '💬 Pregúntame';
    }
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => setChatOpen(!chatBox.classList.contains('open')));
    }

    // ===== Motor NLP estático mejorado =====
    const SUGGESTIONS = [
        '🚀 Tour guiado',
        '📄 Ver CV / Resumen',
        '¿Qué certificaciones tienes?',
        '¿Dónde has trabajado?',
        '¿Qué proyectos has hecho?',
        '¿Cómo te contacto?'
    ];

    const STOP = new Set([
        'de', 'la', 'el', 'los', 'las', 'un', 'una', 'unos', 'unas', 'que', 'y', 'o', 'en', 'con', 'por', 'para',
        'tu', 'tus', 'tiene', 'tienes', 'tienen', 'sobre', 'del', 'al', 'me', 'mi', 'mis', 'es', 'se', 'a', 'como',
        'cual', 'cuales', 'donde', 'cuando', 'dime', 'cuentame', 'hablame', 'quiero', 'saber', 'puedes', 'algo',
        'mas', 'hay', 'has', 'ha', 'eres', 'lo', 'le', 'si', 'no', 'muy', 'hacer', 'haces', 'ian', 'reyes'
    ]);

    const SECTION_KW = {
        experiencia: ['experiencia', 'laboral', 'trabajo', 'trabajos', 'trabajado', 'trabajaste', 'empleo', 'empleos', 'puesto', 'puestos', 'trayectoria', 'profesional', 'empresa', 'empresas', 'maya', 'siayec', 'sonda', 'teleco', 'metrobus', 'telmex'],
        proyectos: ['proyecto', 'proyectos', 'portafolio', 'estacion', 'amd', 'rocm', 'comfyui', 'stable', 'diffusion', 'ia', 'inteligencia', 'artificial', 'galaxy', 'lora'],
        habilidades: ['habilidad', 'habilidades', 'skills', 'stack', 'sabes', 'tecnologia', 'tecnologias', 'tecnico', 'tecnicas', 'dominas', 'herramientas', 'redes', 'cctv', 'ciberseguridad', 'soporte'],
        academico: ['formacion', 'estudios', 'estudiado', 'estudiaste', 'estudio', 'escuela', 'academico', 'academica', 'carrera', 'educacion', 'universidad', 'tsu', 'utn', 'cetis', 'bachillerato'],
        certificados: ['certificado', 'certificados', 'certificacion', 'certificaciones', 'certificate', 'curso', 'cursos', 'diploma', 'diplomas', 'credencial', 'credenciales', 'tryhackme', 'coursera', 'hcsa'],
        contacto: ['contacto', 'contactar', 'contactarte', 'correo', 'email', 'mail', 'telefono', 'celular', 'whatsapp', 'linkedin', 'github', 'llamar']
    };

    const SYNONYMS = {
        camaras: 'cctv',
        videovigilancia: 'cctv',
        seguridad: 'ciberseguridad',
        cyber: 'ciberseguridad',
        pentesting: 'ciberseguridad',
        soc: 'ciberseguridad',
        cisco: 'ccna',
        fibra: 'otdr',
        biometrico: 'biotime',
        biometricos: 'biotime',
        zkteco: 'biotime',
        pos: 'zetus',
        computadora: 'estacion',
        gpu: 'rx',
        radeon: 'rx'
    };

    const RECENT = new Set(['ultimo', 'ultima', 'actual', 'actualmente', 'reciente', 'ahora', 'recientemente']);

    function norm(s) {
        return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function stem(t) {
        if (t.length > 5 && t.endsWith('es')) return t.slice(0, -2);
        if (t.length > 4 && t.endsWith('s')) return t.slice(0, -1);
        return t;
    }

    function tokens(s) {
        return norm(s).split(' ').filter(Boolean).map(w => {
            const mapped = SYNONYMS[w] || w;
            return stem(mapped);
        });
    }

    function plain(html) {
        return html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    }

    function editDistance(a, b) {
        if (Math.abs(a.length - b.length) > 2) return 99;
        const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
        for (let j = 1; j <= b.length; j++) dp[0][j] = j;
        for (let i = 1; i <= a.length; i++) {
            for (let j = 1; j <= b.length; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
            }
        }
        return dp[a.length][b.length];
    }

    function fuzzyMatch(token, vocabList) {
        if (token.length < 5) return null;
        const maxDist = token.length >= 8 ? 2 : 1;
        let best = null;
        let bestDist = maxDist + 1;
        for (const v of vocabList) {
            if (Math.abs(v.length - token.length) > maxDist) continue;
            const d = editDistance(token, v);
            if (d <= maxDist && d < bestDist) {
                best = v;
                bestDist = d;
            }
        }
        return best;
    }

    const KW = {};
    const ALL_VOCAB = new Set();
    Object.keys(SECTION_KW).forEach(k => {
        KW[k] = new Set(SECTION_KW[k].map(w => {
            const s = stem(norm(w));
            ALL_VOCAB.add(s);
            return s;
        }));
    });

    // Construir índice de búsqueda a partir de PortfolioData.sectionsData
    const index = [];
    Object.keys(sectionsData).forEach(sid => {
        const sec = sectionsData[sid];
        sec.tabs.forEach(tab => {
            const rawText = sec.content[tab] || '';
            const text = plain(rawText);
            const counts = {};
            tokens(text).forEach(t => {
                counts[t] = (counts[t] || 0) + 1;
                if (t.length >= 4) ALL_VOCAB.add(t);
            });
            index.push({
                sid,
                tab,
                title: sec.title,
                nameTokens: new Set(tokens(tab)),
                titleTokens: new Set(tokens(sec.title)),
                counts,
                text
            });
        });
    });

    const VOCAB_ARRAY = Array.from(ALL_VOCAB);

    function summarize(text) {
        if (text.length <= 280) return text;
        const cut = text.slice(0, 280);
        const lastSpace = cut.lastIndexOf(' ');
        return (lastSpace > 180 ? cut.slice(0, lastSpace) : cut) + '…';
    }

    function find(sid, tab) {
        return index.find(i => i.sid === sid && i.tab === tab);
    }

    function tabAnswer(entries, intro) {
        const top = entries[0];
        return {
            text: (intro || `Esto encontré en ${top.title} → ${top.tab}:`) + '\n\n' + summarize(top.text),
            actions: entries.slice(0, 3).map(e => ({ type: 'modal', label: `Ver: ${e.tab}`, sid: e.sid, tab: e.tab }))
        };
    }

    function sectionList(sid, intro) {
        const sec = sectionsData[sid];
        return {
            text: `${intro}\n\n${sec.tabs.join(' · ')}`,
            actions: [{ type: 'modal', label: `Abrir ${sec.title}`, sid, tab: sec.tabs[0] }]
        };
    }

    function answer(question) {
        const n = norm(question);
        if (!n) return null;

        // Comandos rápidos desde chips
        if (/\b(tour|recorrido|guiame)\b/.test(n)) {
            return {
                text: '¡Claro! Puedo darte un recorrido rápido destacando cada tarjeta de la interfaz para mostrarte experiencia, proyectos, certificados y contacto.',
                actions: [{ type: 'tour', label: '🚀 Iniciar Tour Guiado' }]
            };
        }

        if (/\b(cv|curriculum|hoja de vida|resumen|pdf|descargar)\b/.test(n)) {
            return {
                text: `Aquí tienes la Vista CV ejecutiva de ${profile.fullName} (${profile.role}). Desde ahí puedes revisarlo completo o guardarlo como PDF.`,
                actions: [
                    { type: 'cv', label: '📄 Abrir Vista CV / PDF' },
                    { type: 'modal', label: '💼 Ver Experiencia', sid: 'experiencia', tab: sectionsData.experiencia.tabs[0] }
                ]
            };
        }

        if (/\b(disponibilidad|disponible|modalidad|ubicacion|contratar|reclutador|vacante|horario)\b/.test(n)) {
            return {
                text: `${profile.availability}.\n\nÁreas de enfoque:\n• ${profile.highlights.join('\n• ')}`,
                actions: [
                    { type: 'cv', label: '📄 Ver CV completo' },
                    { type: 'modal', label: '📧 Contactar a Ian', sid: 'contacto', tab: 'Contacto' }
                ]
            };
        }

        const rawToks = tokens(question).filter(t => !STOP.has(t) && t.length >= 2);
        const toks = rawToks.map(t => (ALL_VOCAB.has(t) ? t : (fuzzyMatch(t, VOCAB_ARRAY) || t)));

        if (/^(hola|buenas|buenos|hey|que tal|saludos|hi|hello)\b/.test(n) && toks.length <= 2) {
            return {
                text: '¡Hola! 👋 Soy el asistente virtual de Ian Reyes. Puedo mostrarte su experiencia, proyectos, habilidades, certificados o abrir su CV imprimible. ¿Qué te gustaría revisar?',
                actions: [
                    { type: 'tour', label: '🚀 Tour guiado' },
                    { type: 'cv', label: '📄 Vista CV / PDF' }
                ]
            };
        }

        if (/\b(gracias|thanks|genial|perfecto|excelente)\b/.test(n) && toks.length <= 2) {
            return { text: '¡Con gusto! 😊 Si necesitas el correo de Ian o abrir alguna otra sección, aquí sigo.' };
        }

        if (/\b(ayuda|que puedes|que haces|como funcionas|como funciona)\b/.test(n)) {
            return {
                text: 'Puedo responder preguntas sobre Ian, abrir directamente la pestaña exacta o guiarte paso a paso por la interfaz. Prueba preguntar por: "CV", "proyectos de IA", "último empleo", "TryHackMe", "Hikvision" o "contacto".',
                actions: [{ type: 'tour', label: '🚀 Iniciar Tour Guiado' }]
            };
        }

        if (/\b(quien eres|quien es ian|presentate|sobre ti|acerca de|perfil)\b/.test(n)) {
            return {
                text: `${profile.fullName} — ${profile.role}.\n${profile.headline}.`,
                actions: [
                    { type: 'cv', label: '📄 Ver CV / Resumen' },
                    { type: 'modal', label: '💼 Experiencia', sid: 'experiencia', tab: sectionsData.experiencia.tabs[0] },
                    { type: 'modal', label: '📜 Certificados', sid: 'certificados', tab: sectionsData.certificados.tabs[0] }
                ]
            };
        }

        const hitSections = Object.keys(KW).filter(k => toks.some(t => KW[k].has(t)));

        if (hitSections.includes('contacto')) {
            return {
                text: `Puedes contactar directamente a ${profile.name}:\n• Email: ${profile.email}\n• Tel / WhatsApp: ${profile.phoneDisplay}\n• LinkedIn: ${profile.linkedinLabel}`,
                actions: [
                    { type: 'modal', label: '📧 Abrir Contacto', sid: 'contacto', tab: 'Contacto' },
                    { type: 'copy', label: '📋 Copiar correo', value: profile.email }
                ]
            };
        }

        if (hitSections.includes('experiencia') && toks.some(t => RECENT.has(t))) {
            const e = find('experiencia', sectionsData.experiencia.tabs[0]);
            return tabAnswer([e], 'Su puesto más reciente:');
        }

        const allKw = new Set();
        hitSections.forEach(k => KW[k].forEach(w => allKw.add(w)));
        const rest = toks.filter(t => !allKw.has(t));

        if (hitSections.length && rest.length === 0) {
            const sid = hitSections[0];
            const intros = {
                experiencia: 'Trayectoria profesional de Ian:',
                proyectos: 'Proyectos técnicos y personales:',
                habilidades: 'Áreas de habilidades técnicas:',
                academico: 'Formación académica y programas:',
                certificados: 'Certificaciones verificables:'
            };
            return sectionList(sid, intros[sid] || 'Contenido disponible:');
        }

        const queryTerms = rest.length ? rest : toks;
        const scored = index.map(e => {
            let score = 0;
            queryTerms.forEach(t => {
                if (e.nameTokens.has(t)) score += 5;
                if (e.titleTokens.has(t)) score += 2.5;
                if (e.counts[t]) score += 1.2 + Math.min(e.counts[t] - 1, 3) * 0.35;
            });
            if (score > 0 && hitSections.includes(e.sid)) score += 3;
            return { e, score };
        }).filter(x => x.score >= 1.2).sort((a, b) => b.score - a.score);

        if (scored.length) {
            const best = scored[0].score;
            const top = scored.filter(x => x.score >= best * 0.65).map(x => x.e);
            return tabAnswer(top);
        }

        if (hitSections.length) {
            return sectionList(hitSections[0], 'Esto es lo que encontré en esa sección:');
        }

        return {
            text: 'No encontré una coincidencia exacta 🤔. Puedo contarte sobre la experiencia, proyectos de IA, habilidades, certificaciones, CV o contacto de Ian.',
            actions: [
                { type: 'tour', label: '🚀 Tour guiado' },
                { type: 'cv', label: '📄 Ver CV completo' }
            ]
        };
    }

    // ===== Interfaz de chat con historial y efecto de escritura =====
    let activeTypingTimer = null;

    function executeAction(act, btnEl) {
        if (act.type === 'tour') {
            startTour();
            return;
        }
        if (act.type === 'cv') {
            if (mobileMQ.matches) setChatOpen(false);
            App.openCvModal();
            return;
        }
        if (act.type === 'copy') {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(act.value).then(() => {
                    const prev = btnEl.textContent;
                    btnEl.textContent = '✓ Correo copiado';
                    setTimeout(() => { btnEl.textContent = prev; }, 1800);
                }).catch(() => {});
            }
            return;
        }
        if (act.type === 'modal') {
            if (mobileMQ.matches) setChatOpen(false);
            App.openModal(act.sid, act.tab);
        }
    }

    function appendTurn(question, res) {
        clearInterval(activeTypingTimer);

        const turn = document.createElement('div');
        turn.className = 'chat-turn';

        const qEl = document.createElement('div');
        qEl.className = 'chat-q';
        qEl.textContent = question;

        const aEl = document.createElement('div');
        aEl.className = 'chat-a';

        turn.append(qEl, aEl);
        chatThread.appendChild(turn);

        // Limitar historial a los últimos 8 turnos para mantenerlo ligero
        while (chatThread.children.length > 8) {
            chatThread.removeChild(chatThread.firstChild);
        }

        answerBox.classList.add('visible');

        const fullText = res.text || '';
        const reducedMotion = global.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function attachActions() {
            if (res.actions && res.actions.length) {
                const box = document.createElement('div');
                box.className = 'chat-actions';
                res.actions.forEach(act => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.textContent = act.label;
                    b.addEventListener('click', () => executeAction(act, b));
                    box.appendChild(b);
                });
                turn.appendChild(box);
            }
            chatThread.scrollTop = chatThread.scrollHeight;
        }

        if (reducedMotion || fullText.length < 24) {
            aEl.textContent = fullText;
            attachActions();
            return;
        }

        let pos = 0;
        const step = Math.max(3, Math.ceil(fullText.length / 28));
        activeTypingTimer = setInterval(() => {
            pos += step;
            aEl.textContent = fullText.slice(0, pos);
            chatThread.scrollTop = chatThread.scrollHeight;
            if (pos >= fullText.length) {
                clearInterval(activeTypingTimer);
                aEl.textContent = fullText;
                attachActions();
            }
        }, 16);
    }

    function ask(question) {
        question = question.trim();
        if (!question) return;

        if (mobileMQ.matches && !chatBox.classList.contains('open')) {
            setChatOpen(true);
        }

        App.playTone(500, 0.05, 'sine');
        if (pupils.left && pupils.right) {
            pupils.left.style.transform = 'translate(0px, 6px)';
            pupils.right.style.transform = 'translate(0px, 6px)';
        }

        const res = answer(question) || { text: 'Escribe tu pregunta y con gusto te ayudo 🙂' };
        setTimeout(() => {
            appendTurn(question, res);
            if (botCheeks) {
                botCheeks.classList.add('happy');
                setTimeout(() => botCheeks.classList.remove('happy'), 1200);
            }
            App.playTone(680, 0.06, 'sine');
        }, 140);
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            ask(input.value);
            input.value = '';
        });
    }

    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', () => answerBox.classList.remove('visible'));
    }

    if (clearChatBtn) {
        clearChatBtn.addEventListener('click', () => {
            chatThread.innerHTML = '';
            answerBox.classList.remove('visible');
        });
    }

    if (chipsBox) {
        SUGGESTIONS.forEach(s => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'chat-chip';
            chip.textContent = s;
            chip.addEventListener('click', () => {
                if (s.includes('Tour guiado')) {
                    startTour();
                } else if (s.includes('Ver CV')) {
                    App.openCvModal();
                } else {
                    ask(s);
                }
            });
            chipsBox.appendChild(chip);
        });
    }
})(window);
