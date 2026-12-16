(function (global) {
    'use strict';

    const { profile, cards, sectionsData } = global.PortfolioData;

    // ===== Audio opcional (solo tras interacción, con botón de silencio) =====
    let audioContext = null;
    let audioMuted = localStorage.getItem('portfolio_audio_muted') === 'true';

    function updateSoundButton() {
        const btn = document.getElementById('soundToggle');
        if (!btn) return;
        btn.setAttribute('aria-pressed', String(!audioMuted));
        btn.innerHTML = audioMuted
            ? '🔇 <span class="btn-label-hide-sm">Sin sonido</span>'
            : '🔊 <span class="btn-label-hide-sm">Sonido</span>';
        btn.title = audioMuted ? 'Activar efectos de sonido' : 'Silenciar efectos de sonido';
    }

    function ensureAudioContext() {
        if (audioMuted) return null;
        if (!audioContext) {
            const Ctx = global.AudioContext || global.webkitAudioContext;
            if (!Ctx) return null;
            audioContext = new Ctx();
        }
        if (audioContext.state === 'suspended') {
            audioContext.resume().catch(() => {});
        }
        return audioContext;
    }

    function playTone(frequency, duration, type = 'sine') {
        if (audioMuted) return;
        const ctx = ensureAudioContext();
        if (!ctx) return;
        try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = frequency;
            osc.type = type;
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + duration);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);
        } catch (e) {
            // Ignorar si el navegador bloquea audio antes de interacción
        }
    }

    // ===== Referencias DOM =====
    const botContainer = document.getElementById('botContainer');
    const botHead = document.querySelector('.bot-head');
    const bot3d = document.querySelector('.bot-3d');
    const botBody = document.getElementById('botBody');
    const botCheeks = document.getElementById('botCheeks');
    const botMessage = document.getElementById('botMessage');
    const pupils = {
        left: document.getElementById('pupilLeft'),
        right: document.getElementById('pupilRight')
    };
    const eyeContainers = document.querySelectorAll('.eye-container');
    const planets = document.querySelectorAll('.planet');

    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalTabs = document.getElementById('modalTabs');
    const modalContent = document.getElementById('modalContent');

    const cvModal = document.getElementById('cvModal');
    const cvSheet = document.getElementById('cvSheet');

    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');

    let isCardHovered = false;
    let botOverrideTimer = null;

    function setBotSpeech(text, temporaryMs = 0) {
        if (!botMessage) return;
        clearTimeout(botOverrideTimer);
        botMessage.style.opacity = '0.25';
        setTimeout(() => {
            botMessage.textContent = text;
            botMessage.style.opacity = '1';
        }, 110);
        if (temporaryMs > 0) {
            botOverrideTimer = setTimeout(() => {
                document.dispatchEvent(new CustomEvent('bot:restore-message'));
            }, temporaryMs);
        }
    }

    function lookAtElement(el) {
        if (!el || !botContainer || !pupils.left || !pupils.right) return;
        const rect = el.getBoundingClientRect();
        const botRect = botContainer.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - (botRect.left + botRect.width / 2);
        const dy = rect.top + rect.height / 2 - (botRect.top + botRect.height / 2);
        const moveX = Math.max(-8, Math.min(8, dx / 45));
        const moveY = Math.max(-8, Math.min(8, dy / 45));
        pupils.left.style.transform = `translate(${moveX}px, ${moveY}px)`;
        pupils.right.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

    function resetPupils() {
        if (!pupils.left || !pupils.right) return;
        pupils.left.style.transform = 'translate(0px, 0px)';
        pupils.right.style.transform = 'translate(0px, 0px)';
    }

    // ===== Renderizado de tarjetas principales =====
    function renderCards() {
        const leftCol = document.getElementById('cardsLeft');
        const rightCol = document.getElementById('cardsRight');
        if (!leftCol || !rightCol) return;

        leftCol.innerHTML = '';
        rightCol.innerHTML = '';

        cards.forEach(card => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-card';
            btn.dataset.section = card.id;
            btn.setAttribute('aria-label', `${card.title}: ${card.desc}`);
            btn.innerHTML = `
                <div class="option-icon" aria-hidden="true">${card.icon}</div>
                <div class="option-body">
                    <div class="option-title">${card.title}</div>
                    <div class="option-desc">${card.desc}</div>
                </div>
            `;

            btn.addEventListener('click', () => {
                playTone(520, 0.08, 'sine');
                openModal(card.id);
            });

            btn.addEventListener('mouseenter', () => {
                isCardHovered = true;
                playTone(760, 0.05, 'sine');
                lookAtElement(btn);
                document.dispatchEvent(new CustomEvent('bot:card-focus', { detail: { card } }));
            });

            btn.addEventListener('focus', () => {
                isCardHovered = true;
                lookAtElement(btn);
                document.dispatchEvent(new CustomEvent('bot:card-focus', { detail: { card } }));
            });

            btn.addEventListener('mouseleave', () => {
                isCardHovered = false;
                resetPupils();
                document.dispatchEvent(new CustomEvent('bot:card-blur'));
            });

            btn.addEventListener('blur', () => {
                isCardHovered = false;
                resetPupils();
                document.dispatchEvent(new CustomEvent('bot:card-blur'));
            });

            (card.side === 'left' ? leftCol : rightCol).appendChild(btn);
        });
    }

    // ===== Seguimiento de ojos y parallax sutil =====
    document.addEventListener('mousemove', (e) => {
        if (!botContainer || !botHead || isCardHovered) return;
        const rect = botContainer.getBoundingClientRect();
        const botCenterX = rect.left + rect.width / 2;
        const botCenterY = rect.top + rect.height / 2;
        const deltaX = e.clientX - botCenterX;
        const deltaY = e.clientY - botCenterY;
        const distance = Math.hypot(deltaX, deltaY);

        const headRotateY = Math.max(-18, Math.min(18, (deltaX / global.innerWidth) * 36));
        const headRotateX = Math.max(-18, Math.min(18, -(deltaY / global.innerHeight) * 28));
        botHead.style.transform = `translateX(-50%) rotateY(${headRotateY}deg) rotateX(${headRotateX}deg)`;

        const moveX = Math.max(-7, Math.min(7, (deltaX / (global.innerWidth / 2)) * 7));
        const moveY = Math.max(-7, Math.min(7, (deltaY / (global.innerHeight / 2)) * 7));
        pupils.left.style.transform = `translate(${moveX}px, ${moveY}px)`;
        pupils.right.style.transform = `translate(${moveX}px, ${moveY}px)`;

        if (distance < 260) {
            botCheeks.classList.add('happy');
        } else {
            botCheeks.classList.remove('happy');
        }

        // Parallax sutil en planetas
        const normX = (e.clientX / global.innerWidth - 0.5) * 14;
        const normY = (e.clientY / global.innerHeight - 0.5) * 14;
        planets.forEach((p, idx) => {
            const factor = (idx + 1) * 0.45;
            p.style.transform = `translate(${normX * factor}px, ${normY * factor}px)`;
        });
    });

    // Parpadeo natural (sin pitidos automáticos)
    function scheduleBlink() {
        const delay = Math.random() * 3200 + 2200;
        setTimeout(() => {
            eyeContainers.forEach(eye => eye.classList.add('blink'));
            setTimeout(() => {
                eyeContainers.forEach(eye => eye.classList.remove('blink'));
            }, 150);
            scheduleBlink();
        }, delay);
    }
    scheduleBlink();

    if (botBody) {
        botBody.addEventListener('click', () => {
            playTone(620, 0.06, 'sine');
            setTimeout(() => playTone(820, 0.08, 'sine'), 65);
            if (bot3d) {
                bot3d.style.transform = 'scale(1.08)';
                setTimeout(() => { bot3d.style.transform = ''; }, 160);
            }
            botCheeks.classList.add('happy');
            setBotSpeech('¡Gracias por explorar mi portafolio! ¿Quieres hacer un tour rápido o preguntarme algo? 😊', 2800);
            setTimeout(() => botCheeks.classList.remove('happy'), 1800);
        });
    }

    // ===== Utilidades de copiar al portapapeles =====
    function bindCopyButtons(root) {
        root.querySelectorAll('.js-copy-email').forEach(btn => {
            btn.addEventListener('click', () => {
                const value = btn.dataset.copy || profile.email;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(value).then(() => {
                        const prev = btn.textContent;
                        btn.textContent = '✓ Copiado';
                        setTimeout(() => { btn.textContent = prev; }, 1800);
                    }).catch(() => {});
                }
            });
        });
    }

    // ===== Renderizado de Certificados con filtros =====
    function renderCertificatesModal(data, targetTab) {
        modalTabs.innerHTML = '';
        modalContent.innerHTML = '';

        const filtersWrap = document.createElement('div');
        filtersWrap.className = 'cert-filters';

        const grid = document.createElement('div');
        grid.className = 'cert-grid';

        let activeCat = 'all';

        function drawCards() {
            grid.innerHTML = '';
            const items = activeCat === 'all'
                ? data.items
                : data.items.filter(item => item.category === activeCat);

            items.forEach(item => {
                const card = document.createElement('article');
                card.className = 'cert-card';
                if (targetTab && item.tab === targetTab) {
                    card.classList.add('is-highlighted');
                }
                card.dataset.certTab = item.tab;

                const linksHtml = [];
                if (item.url) {
                    linksHtml.push(`<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-pill">🔗 ${item.linkLabel || 'Ver credencial'}</a>`);
                }
                if (item.extraLinkUrl) {
                    linksHtml.push(`<a href="${item.extraLinkUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill">${item.extraLinkLabel}</a>`);
                }

                card.innerHTML = `
                    <div class="cert-meta">
                        <span class="cert-issuer">${item.issuer}</span>
                        <span>${item.date}</span>
                    </div>
                    <h3 class="cert-title">${item.tab}</h3>
                    <p class="cert-summary">${item.summary}</p>
                    <ul class="cert-bullets">${item.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
                    ${item.credentialId ? `<div class="cert-id">ID: ${item.credentialId}</div>` : ''}
                    ${linksHtml.length ? `<div class="cert-links">${linksHtml.join('')}</div>` : ''}
                `;
                grid.appendChild(card);
            });

            if (targetTab) {
                const highlighted = grid.querySelector('.cert-card.is-highlighted');
                if (highlighted) {
                    setTimeout(() => highlighted.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
                }
            }
        }

        data.categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `cert-filter-btn ${cat.id === activeCat ? 'active' : ''}`;
            btn.textContent = cat.label;
            btn.addEventListener('click', () => {
                activeCat = cat.id;
                filtersWrap.querySelectorAll('.cert-filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                playTone(600, 0.05, 'sine');
                drawCards();
            });
            filtersWrap.appendChild(btn);
        });

        modalContent.appendChild(filtersWrap);
        modalContent.appendChild(grid);
        drawCards();
    }

    // ===== Renderizado de secciones con pestañas =====
    function switchTab(tabName) {
        modalTabs.querySelectorAll('.modal-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });
        modalContent.querySelectorAll('.modal-section').forEach(sec => {
            sec.classList.toggle('active', sec.dataset.tab === tabName);
        });
        playTone(600, 0.05, 'sine');
    }

    function openModal(sectionId, targetTab) {
        const data = sectionsData[sectionId];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalContent.scrollTop = 0;

        if (data.isFilterableCards) {
            renderCertificatesModal(data, targetTab);
        } else {
            modalTabs.innerHTML = '';
            modalContent.innerHTML = '';

            const initialTab = targetTab && data.tabs.includes(targetTab) ? targetTab : data.tabs[0];

            data.tabs.forEach(tabName => {
                const tabBtn = document.createElement('button');
                tabBtn.type = 'button';
                tabBtn.className = `modal-tab ${tabName === initialTab ? 'active' : ''}`;
                tabBtn.textContent = tabName;
                tabBtn.dataset.tab = tabName;
                tabBtn.addEventListener('click', () => switchTab(tabName));
                modalTabs.appendChild(tabBtn);

                const sec = document.createElement('div');
                sec.className = `modal-section ${tabName === initialTab ? 'active' : ''}`;
                sec.dataset.tab = tabName;

                const textDiv = document.createElement('div');
                textDiv.className = 'modal-text';
                textDiv.innerHTML = data.content[tabName].replace(/\n/g, '<br>');
                sec.appendChild(textDiv);
                modalContent.appendChild(sec);
            });

            bindCopyButtons(modalContent);
            modalContent.querySelectorAll('.lightbox-trigger').forEach(img => {
                img.addEventListener('click', () => openLightbox(img.getAttribute('src'), img.dataset.caption || img.alt));
            });
        }

        modal.classList.add('active');
        if (global.location.hash !== `#${sectionId}`) {
            history.replaceState(null, '', `#${sectionId}`);
        }
        playTone(460, 0.08, 'sine');
    }

    function closeModal() {
        if (!modal.classList.contains('active')) return;
        modal.classList.remove('active');
        if (global.location.hash && global.location.hash !== '#cv') {
            history.replaceState(null, '', global.location.pathname + global.location.search);
        }
        playTone(380, 0.08, 'sine');
    }

    // ===== Vista CV / Resumen Ejecutivo Imprimible =====
    function buildCvHtml() {
        const expHtml = sectionsData.experiencia.tabs.map(t => {
            const firstLines = sectionsData.experiencia.content[t].replace(/<[^>]+>/g, '').split('\n').filter(Boolean);
            return `
                <div class="cv-item">
                    <div class="cv-item-title">${t} — ${firstLines[0].replace(/^💼\s*/, '')}</div>
                    <div>${firstLines[1] || ''}</div>
                    <ul>${firstLines.slice(2).filter(l => l.startsWith('•')).map(l => `<li>${l.replace(/^•\s*/, '')}</li>`).join('')}</ul>
                </div>
            `;
        }).join('');

        const certsHtml = sectionsData.certificados.items
            .map(c => `<li><strong>${c.tab}</strong> (${c.issuer} · ${c.date})${c.credentialId ? ` — ID: ${c.credentialId}` : ''}</li>`)
            .join('');

        return `
            <div class="cv-sheet">
                <div class="cv-header-block">
                    <div class="cv-name">${profile.fullName}</div>
                    <div class="cv-role">${profile.role}</div>
                    <div class="cv-contact-line">
                        <span>📧 <a href="mailto:${profile.email}" class="inline-link">${profile.email}</a></span>
                        <span>📱 <a href="tel:${profile.phoneHref}" class="inline-link">${profile.phoneDisplay}</a></span>
                        <span>💼 <a href="${profile.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="inline-link">${profile.linkedinLabel}</a></span>
                        <span>🐙 <a href="${profile.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-link">${profile.githubLabel}</a></span>
                    </div>
                </div>

                <div>
                    <div class="cv-section-title">Perfil Profesional</div>
                    <ul>${profile.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
                </div>

                <div>
                    <div class="cv-section-title">Experiencia Profesional</div>
                    ${expHtml}
                </div>

                <div>
                    <div class="cv-section-title">Formación Académica</div>
                    <div class="cv-item">
                        <div class="cv-item-title">TSU en Infraestructura de Redes Digitales — UTN (2019 - 2021)</div>
                        <div>Diseño, implementación y administración de redes de datos, cableado estructurado y Cisco CCNA.</div>
                    </div>
                    <div class="cv-item">
                        <div class="cv-item-title">Bachillerato Tecnológico en Informática — CETIS No. 37 (2015 - 2018)</div>
                        <div>Soporte técnico, desarrollo de software básico y administración de sistemas.</div>
                    </div>
                </div>

                <div>
                    <div class="cv-section-title">Proyectos Técnicos</div>
                    <ul>
                        <li><strong>Estación de Trabajo AMD para IA Generativa (2025):</strong> Ryzen 7 5800X, RX 7600 XT 8GB, 32GB RAM, pipeline local ComfyUI / Stable Diffusion con ROCm en WSL2 (~3x más rápido vs CPU).</li>
                        <li><strong>Sitio Web Completo con IA Generativa (TecNM 2026):</strong> Desarrollo de aplicación web estática mediante ingeniería de prompts.</li>
                    </ul>
                </div>

                <div>
                    <div class="cv-section-title">Certificaciones (${sectionsData.certificados.items.length})</div>
                    <ul>${certsHtml}</ul>
                </div>
            </div>
        `;
    }

    function openCvModal() {
        if (!cvModal || !cvSheet) return;
        cvSheet.innerHTML = buildCvHtml();
        cvModal.classList.add('active');
        history.replaceState(null, '', '#cv');
        playTone(500, 0.08, 'sine');
    }

    function closeCvModal() {
        if (!cvModal || !cvModal.classList.contains('active')) return;
        cvModal.classList.remove('active');
        if (global.location.hash === '#cv') {
            history.replaceState(null, '', global.location.pathname + global.location.search);
        }
    }

    // ===== Lightbox para imágenes de proyectos =====
    function openLightbox(src, caption) {
        if (!lightboxModal || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = caption || '';
        lightboxCaption.textContent = caption || '';
        lightboxModal.classList.add('active');
    }

    function closeLightbox() {
        if (!lightboxModal) return;
        lightboxModal.classList.remove('active');
    }

    // ===== Eventos globales =====
    function handleHashRoute() {
        const hash = (global.location.hash || '').replace('#', '').trim().toLowerCase();
        if (!hash) return;
        if (hash === 'cv') {
            openCvModal();
        } else if (sectionsData[hash]) {
            openModal(hash);
        }
    }

    function bindEvents() {
        renderCards();
        updateSoundButton();

        const soundBtn = document.getElementById('soundToggle');
        if (soundBtn) {
            soundBtn.addEventListener('click', () => {
                audioMuted = !audioMuted;
                localStorage.setItem('portfolio_audio_muted', String(audioMuted));
                updateSoundButton();
                if (!audioMuted) playTone(660, 0.08, 'sine');
            });
        }

        const cvBtn = document.getElementById('openCvBtn');
        if (cvBtn) cvBtn.addEventListener('click', openCvModal);

        const printCvBtn = document.getElementById('printCvBtn');
        if (printCvBtn) printCvBtn.addEventListener('click', () => global.print());

        document.querySelectorAll('[data-close-modal]').forEach(el => {
            el.addEventListener('click', closeModal);
        });
        document.querySelectorAll('[data-close-cv]').forEach(el => {
            el.addEventListener('click', closeCvModal);
        });
        document.querySelectorAll('[data-close-lightbox]').forEach(el => {
            el.addEventListener('click', closeLightbox);
        });

        if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
        if (cvModal) cvModal.addEventListener('click', (e) => { if (e.target === cvModal) closeCvModal(); });
        if (lightboxModal) lightboxModal.addEventListener('click', (e) => { if (e.target === lightboxModal) closeLightbox(); });

        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            if (lightboxModal && lightboxModal.classList.contains('active')) {
                closeLightbox();
            } else if (cvModal && cvModal.classList.contains('active')) {
                closeCvModal();
            } else {
                closeModal();
            }
        });

        global.addEventListener('hashchange', handleHashRoute);
        handleHashRoute();
    }

    global.PortfolioApp = {
        openModal,
        closeModal,
        switchTab,
        openCvModal,
        closeCvModal,
        setBotSpeech,
        lookAtElement,
        resetPupils,
        playTone
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindEvents);
    } else {
        bindEvents();
    }
})(window);
