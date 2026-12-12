    const state = {
      section:      sessionStorage.getItem("section") || "gallery",
      language:     localStorage.getItem("language")  || "pt",
      history:      []
    };
    function getCurrentSection()  { return state.section; }
    function getCurrentLanguage() { return state.language; }
    function saveSection(s)       { state.section = s; sessionStorage.setItem("section", s); }

    // i18n dictionary: every PT/EN string in one place. Elements carry
    // data-i18n (innerHTML), data-i18n-aria-label or data-i18n-alt;
    // applyLanguage swaps them all. No duplicated PT/EN markup.
    const I18N = {
      pt: {
        "meta.h1": "Welbert Rodrigues — Tatuador em Belo Horizonte",
        "a11y.skip": "Pular para o conteúdo",
        "a11y.back": "Voltar",
        "a11y.toggleGallery": "Alternar entre galeria e informações",
        "a11y.toggleLang": "Alternar idioma",
        "a11y.gallery": "Galeria de desenhos",
        "a11y.tattoos": "Galeria de tatuagens",
        "tattoos.alt1": "Tatuagem de orquídea no braço",
        "tattoos.alt2": "Tatuagem de estrela nas costas",
        "tattoos.alt3": "Tatuagem de orquídea vermelha no braço",
        "tattoos.alt4": "Tatuagem de duas flores nas costas",
        "tattoos.alt5": "Tatuagem azul nas costas e na nuca",
        "tattoos.alt6": "Tatuagem de orquídeas na perna",
        "info.howToBook": "Como Agendar",
        "info.quote": "Orçamento",
        "info.quoteText": "Me manda a imagem de referência ou o flash escolhido, o local do corpo e o tamanho aproximado em cm. Com essas informações consigo te passar uma estimativa.",
        "info.deposit": "Agendamento e sinal",
        "info.depositText": "Solicito um sinal de R$ 100 para confirmar o agendamento, descontado do valor final. O sinal garante a reserva do horário e não é reembolsável em caso de cancelamento ou ausência.",
        "info.sessionDay": "No dia da sessão",
        "info.tip1": "Faça uma refeição antes de vir",
        "info.tip2": "Evite álcool na véspera",
        "info.tip3": "Use roupas que facilitem o acesso à área tatuada",
        "info.tip4": "Chegue no horário combinado",
        "info.waitlist": "Lista de espera",
        "info.waitlistText": "Não está na minha cidade? Entra na lista e te aviso quando tiver datas na sua região.",
        "info.waitlistLink": "Entrar na lista",
        "info.aboutLabel": "Sobre o Trabalho",
        "info.aboutQuote": "Não procuro representar a natureza.<br>Me aproximo de seus elementos porque carregam algo que reconheço, mesmo sem conseguir definir completamente.",
        "info.aboutCta": "Ler mais →",
        "info.aboutAria": "Ler sobre o trabalho",
        "sobre.text": "<p>Não procuro representar a natureza.<br>Me aproximo de seus elementos porque carregam algo que reconheço, mesmo sem conseguir definir completamente.</p><p>Certos padrões se repetem, como se existisse uma arquitetura silenciosa atravessando todas as coisas.</p><p>As flores sempre me pareceram honestas.<br>Existem de maneira frágil, se abrem por inteiro e desaparecem sem resistência. Há algo ao mesmo tempo perturbador e belo nisso.</p><p>Talvez os desenhos surjam dessa sensação,<br>a tentativa de ilustrar o interno das coisas, estados que nos atravessam sem encontrar uma forma estável antes do fim.</p><p>Como uma despedida suave.</p>",
        "sobre.role": "Tatuador &amp; Ilustrador · desde 2019",
        "sobre.close": "FECHAR",
        "sobre.closeAria": "Fechar",
        "form.title": "Inscrição na Lista de Espera",
        "form.intro": "Se a sua cidade ainda não está na minha agenda, inscreva-se na lista de espera. Assim que eu confirmar uma data na sua região, entrarei em contato com antecedência para o agendamento.",
        "form.agendaLabel": "Agenda",
        "form.agendaDates": "<span class=\"agenda-item\">BH até 16/12</span> · <span class=\"agenda-item\">RJ 05–10/01</span> · <span class=\"agenda-item\">POA 06–09/02</span> · <span class=\"agenda-item\">SP 13–16/02</span> · <span class=\"agenda-item\">BSB 04–07/03</span>",
        "form.nome": "Nome *",
        "form.cidade": "Cidade *",
        "form.instagram": "Instagram *",
        "form.email": "E-mail *",
        "form.tamanho": "Tamanho da tatuagem (cm)",
        "form.local": "Local do corpo",
        "form.foto": "Foto de referência",
        "form.jaTatuou": "Já tatuou comigo anteriormente?",
        "form.sim": "Sim",
        "form.nao": "Não",
        "form.contato": "Como prefere conversar?",
        "form.telefone": "Telefone com DDD",
        "form.mensagem": "Mensagem",
        "form.submit": "Inscrever-se",
        "form.success": "Inscrição recebida. Entrarei em contato assim que houver datas na sua região.",
        "form.error": "Houve um problema ao enviar sua inscrição. Por favor, tente novamente.",
        "form.sending": "Enviando...",
        "lightbox.reserve": "RESERVAR",
        "lightbox.availability": "Consulte disponibilidade.",
        "lightbox.dialog": "Visualização ampliada",
        "lightbox.close": "Fechar",
        "lightbox.prev": "Imagem anterior",
        "lightbox.next": "Próxima imagem",
        "lightbox.imgAlt": "Imagem ampliada",
        "lightbox.viewBody": "No corpo",
        "lightbox.viewDesign": "Desenho"
      },
      en: {
        "meta.h1": "Welbert Rodrigues — Tattoo Artist in Belo Horizonte",
        "a11y.skip": "Skip to content",
        "a11y.back": "Go back",
        "a11y.toggleGallery": "Switch between gallery and info",
        "a11y.toggleLang": "Switch language",
        "a11y.gallery": "Gallery of drawings",
        "a11y.tattoos": "Tattoo gallery",
        "tattoos.alt1": "Orchid tattoo on the arm",
        "tattoos.alt2": "Star tattoo on the back",
        "tattoos.alt3": "Red orchid tattoo on the arm",
        "tattoos.alt4": "Two-flower tattoo on the back",
        "tattoos.alt5": "Blue tattoo on the back and neck",
        "tattoos.alt6": "Orchid tattoo on the leg",
        "info.howToBook": "How to Book",
        "info.quote": "Getting a Quote",
        "info.quoteText": "Send over a reference image or the flash you're interested in, along with the placement and approximate size in cm. From there I can put together an estimate for you.",
        "info.deposit": "Booking & Deposit",
        "info.depositText": "To lock in your appointment, I ask for a deposit of 20% of the total price, which comes off the final amount. The deposit is non-refundable in the event of a cancellation or no-show.",
        "info.sessionDay": "Day of Your Session",
        "info.tip1": "Eat a proper meal before coming in",
        "info.tip2": "Skip alcohol the night before",
        "info.tip3": "Wear something that gives easy access to the area being tattooed",
        "info.tip4": "Show up on time",
        "info.waitlist": "Waitlist",
        "info.waitlistText": "Not in my current city? Join the waitlist and I'll get in touch when I have dates near you.",
        "info.waitlistLink": "Join the list",
        "info.aboutLabel": "About the Work",
        "info.aboutQuote": "I do not seek to represent nature.<br>I'm drawn to its elements because they carry something I recognize, even if I can't fully define it.",
        "info.aboutCta": "Read more →",
        "info.aboutAria": "Read about the work",
        "sobre.text": "<p>I'm not trying to represent nature.<br>I'm drawn to its elements because they hold something I recognize — something I can't quite name.</p><p>Certain patterns keep coming back, as if a quiet architecture runs through everything.</p><p>Flowers have always struck me as honest.<br>They exist so briefly, open completely, then disappear without a fight. There's something unsettling and beautiful about that.</p><p>Maybe the drawings come from that feeling —<br>an attempt to picture the inside of things. States that move through us before they ever settle.</p><p>Like a soft goodbye.</p>",
        "sobre.role": "Tattoo Artist &amp; Illustrator · since 2019",
        "sobre.close": "CLOSE",
        "sobre.closeAria": "Close",
        "form.title": "Join the Waitlist",
        "form.intro": "If your city isn't on my schedule yet, sign up for the waitlist. Once I confirm a date in your area, I'll reach out in advance to arrange your appointment.",
        "form.agendaLabel": "Schedule",
        "form.agendaDates": "<span class=\"agenda-item\">BH until 16/12</span> · <span class=\"agenda-item\">RJ 05–10/01</span> · <span class=\"agenda-item\">POA 06–09/02</span> · <span class=\"agenda-item\">SP 13–16/02</span> · <span class=\"agenda-item\">BSB 04–07/03</span>",
        "form.nome": "Name *",
        "form.cidade": "City *",
        "form.instagram": "Instagram *",
        "form.email": "E-mail *",
        "form.tamanho": "Tattoo size (cm)",
        "form.local": "Body placement",
        "form.foto": "Reference photo",
        "form.jaTatuou": "Have you gotten tattooed by me before?",
        "form.sim": "Yes",
        "form.nao": "No",
        "form.contato": "Best way to reach you?",
        "form.telefone": "Phone with area code",
        "form.mensagem": "Message",
        "form.submit": "Submit",
        "form.success": "You're on the list. I'll reach out as soon as dates are available in your area.",
        "form.error": "There was an error submitting your form. Please try again.",
        "form.sending": "Sending...",
        "lightbox.reserve": "BOOK",
        "lightbox.availability": "Check availability.",
        "lightbox.dialog": "Enlarged view",
        "lightbox.close": "Close",
        "lightbox.prev": "Previous image",
        "lightbox.next": "Next image",
        "lightbox.imgAlt": "Enlarged image",
        "lightbox.viewBody": "On the body",
        "lightbox.viewDesign": "Design"
      }
    };

    // WhatsApp number, single source of truth: the contact link in index.html.
    // updateReserveLink builds its wa.me URL from here, so the number
    // is written in one place only.
    const WHATSAPP_NUMBER = (document.querySelector('#contact-section a.whatsapp')?.href || '').replace('https://wa.me/', '');

    function handleBack() {
      if (pushedLayers > 0) {
        // A browser entry exists for this section: unwind it and let the
        // popstate handler run the section back below.
        closeTopLayerViaBack();
        return;
      }
      if (state.history.length > 0) {
        const prev = state.history.pop();
        showSection(prev, true);
      } else {
        // No history (e.g. page reloaded while on INFO): back goes to the gallery.
        showSection("gallery", true);
      }
    }

    // System back button (Android Chrome): the site used to keep its own
    // history only (state.history), so one press of the phone's back
    // button left the page. Each layer now pushes a browser-history entry
    // when it opens; a back press pops it and the popstate handler unwinds
    // the topmost layer instead of leaving.
    // The pushed states carry no data, so the browser forward button is
    // not restored on purpose.
    let pushedLayers = 0;
    let backNavPending = false;

    function pushLayerState() {
      pushedLayers++;
      history.pushState({ layer: true }, '');
    }

    function closeTopLayerViaBack() {
      // Close path for the X / FECHAR / backdrop / Escape / in-page-back
      // buttons: unwind one browser entry and let the popstate handler do
      // the hiding. Guarded so a double tap cannot pop two entries.
      if (backNavPending) return;
      backNavPending = true;
      history.back();
    }

    window.addEventListener('popstate', function() {
      backNavPending = false;
      pushedLayers = Math.max(0, pushedLayers - 1);
      const lightbox = document.getElementById("lightbox");
      const tattoosLightbox = document.getElementById("tattoos-lightbox");
      const sobre = document.getElementById("sobre-overlay");
      if (lightbox.style.display === "flex") {
        closeLightbox();
      } else if (tattoosLightbox.style.display === "flex") {
        closeTattoosLightbox();
      } else if (sobre.style.display === "block") {
        closeSobre();
      } else if (state.section !== "gallery") {
        handleBack();
      }
      // else: top level, nothing open — the browser leaves the page.
    });

    let sobreOpener = null;

    function openSobre() {
      sobreOpener = document.activeElement;
      const activeText = document.getElementById('sobre-overlay-text');
      activeText.querySelectorAll('p').forEach(p => {
        p.style.animation = 'none';
        p.offsetHeight;
        p.style.animation = '';
      });
      document.getElementById('sobre-overlay').style.display = 'block';
      pushLayerState();
      document.documentElement.style.overflow = 'hidden';
      const closeBtn = document.getElementById('sobre-close-btn');
      if (closeBtn) closeBtn.focus();
    }
    function closeSobre() {
      const overlay = document.getElementById('sobre-overlay');
      const wasOpen = overlay.style.display === 'block';
      overlay.style.display = 'none';
      document.documentElement.style.overflow = '';
      if (wasOpen && sobreOpener && document.contains(sobreOpener)) {
        sobreOpener.focus();
      }
      sobreOpener = null;
    }

    // Focus trap: keep Tab cycling inside an open dialog instead of
    // letting keyboard focus escape to the page behind it.
    function trapFocus(container, e) {
      const focusable = [...container.querySelectorAll('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')]
        .filter(el => !el.disabled && (el.offsetParent !== null || getComputedStyle(el).position === 'fixed'));
      if (focusable.length === 0) {
        // No buttons inside (tattoos lightbox): hold focus on the photo
        // itself instead of letting Tab escape to the page behind.
        e.preventDefault();
        const fallback = container.querySelector('[tabindex="-1"]');
        if (fallback) fallback.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") {
        if (document.getElementById("lightbox").style.display === "flex"
          || document.getElementById("tattoos-lightbox").style.display === "flex"
          || document.getElementById("sobre-overlay").style.display === "block") {
          closeTopLayerViaBack();
        }
      }
      if (e.key === "Tab") {
        const lightbox = document.getElementById("lightbox");
        if (lightbox.style.display === "flex") trapFocus(lightbox, e);
        const tattoosLightbox = document.getElementById("tattoos-lightbox");
        if (tattoosLightbox.style.display === "flex") trapFocus(tattoosLightbox, e);
        const sobre = document.getElementById("sobre-overlay");
        if (sobre.style.display === "block") trapFocus(sobre, e);
      }
      if (document.getElementById("lightbox").style.display === "flex") {
        if (e.key === "ArrowLeft")  changeImage(-1);
        if (e.key === "ArrowRight") changeImage(1);
      }
      if (document.getElementById("tattoos-lightbox").style.display === "flex") {
        if (e.key === "ArrowLeft")  changeTattooImage(-1);
        if (e.key === "ArrowRight") changeTattooImage(1);
      }
    });

    if (window.location.search.includes('fbclid')) {
      const url = new URL(window.location);
      url.searchParams.delete('fbclid');
      history.replaceState(null, '', url.pathname + url.search);
    }

    const imagensValidas = [
      1,2,4,5,6,7,8,9,10,12,13,
      16,17,18,20,21,23,24,25,26,
      27,29,30,31,33,34,35,36,39,
      40,41,43,44,45,46,47,48,49,
      51,52,53,54,55,56,57,58,59,
      60,61,62,64,65,66,67,68,69,
      72,73,74,75,76,77,78,79,80,
      81,82,83,84,85,86,87,88,89,
      90,91,92,93,
    ];
    const imagensOrdenadas = [...imagensValidas].reverse();
    
    const galleryContainer = document.querySelector('.gallery');
    const galleryFragment = document.createDocumentFragment();

    const lazyImageObserver = ('IntersectionObserver' in window)
      ? new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const img = entry.target;
            const src = img.getAttribute('data-src');
            if (src) {
              img.src = src;
              img.removeAttribute('data-src');
              img.addEventListener('load',  () => img.classList.add('lazy-loaded'), { once: true });
              img.addEventListener('error', () => img.classList.add('lazy-loaded'), { once: true });
            }
            observer.unobserve(img);
          });
        }, { rootMargin: '400px 0px', threshold: 0 })
      : null;

    imagensOrdenadas.forEach((num, idx) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'gallery-item';
      const img = document.createElement('img');
      const src = `images/thumbs/desenho${num}.jpg`;
      const fullSrc = `images/desenho${num}.jpg`;
      img.alt = `Desenho ${num}`;
      img.width = 600;
      img.height = 801;
      img.decoding = 'async';
      img.onerror = function() {
        // Thumb failed (e.g. not uploaded yet): fall back to the full image once.
        if (this.dataset.fallbackDone) { this.style.display = 'none'; return; }
        this.dataset.fallbackDone = '1';
        this.onerror = null;
        this.src = fullSrc;
        this.addEventListener('error', () => { this.style.display = 'none'; }, { once: true });
      };
      if (idx < 4) {
        // First screen: load right away, high priority.
        img.src = src;
        img.setAttribute('fetchpriority', 'high');
        img.addEventListener('load', () => img.classList.add('lazy-loaded'), { once: true });
      } else if (lazyImageObserver) {
        img.setAttribute('data-src', src);
        img.setAttribute('loading', 'lazy');
      } else {
        img.src = src;
        img.classList.add('lazy-loaded');
      }
      img.onclick = () => openLightbox(num);
      // Keyboard access: the image is a button-like control.
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', img.alt);
      img.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(num);
        }
      });
      wrapper.appendChild(img);
      galleryFragment.appendChild(wrapper);
      if (lazyImageObserver) lazyImageObserver.observe(img);
    });
    galleryContainer.appendChild(galleryFragment);
    
    let currentIndex = 0;
    let lightboxOpener = null;

    // Drawings that also have a body sketch (images/corpo/desenhoN.jpg):
    // the lightbox shows a "No corpo" toggle only for these.
    const desenhosComCorpo = { 62: true };
    let showingBody = false;

    function updateBodyButton() {
      const btn = document.getElementById("lightbox-body-btn");
      const num = imagensOrdenadas[currentIndex];
      const hasBody = !!desenhosComCorpo[num];
      btn.hidden = !hasBody;
      document.getElementById("lightbox").classList.toggle("has-body-btn", hasBody);
      const dict = I18N[getCurrentLanguage()];
      btn.textContent = showingBody ? dict["lightbox.viewDesign"] : dict["lightbox.viewBody"];
      btn.setAttribute("aria-pressed", showingBody ? "true" : "false");
    }

    function toggleBodyView() {
      const num = imagensOrdenadas[currentIndex];
      if (!desenhosComCorpo[num]) return;
      showingBody = !showingBody;
      document.getElementById("lightbox-img").src = showingBody
        ? `images/corpo/desenho${num}.jpg`
        : `images/desenho${num}.jpg`;
      updateBodyButton();
    }

    function updateReserveLink() {
      const num = imagensOrdenadas[currentIndex];
      // Page per drawing, not the image itself: WhatsApp uses the page's
      // og:image (the wide version) for the preview, so it shows the whole
      // drawing; opening the link shows the tall original at full size.
      const pageUrl = `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, '')}/desenho${num}.html`;
      const isPt = getCurrentLanguage() === "pt";
      const msg = isPt
        ? `Olá, tenho interesse em agendar uma tatuagem. Segue o desenho: ${pageUrl}`
        : `Hi, I'm interested in booking a tattoo. Here's the design: ${pageUrl}`;
      document.getElementById("lightbox-reserve-btn").href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    function openLightbox(num) {
      lightboxOpener = document.activeElement;
      currentIndex = imagensOrdenadas.indexOf(num);
      document.getElementById("lightbox").style.display = "flex";
      pushLayerState();
      updateLightboxImage();
      updateReserveLink();
      const closeBtn = document.querySelector("#lightbox .close-btn");
      if (closeBtn) closeBtn.focus();
    }
    function closeLightbox() {
      const lightbox = document.getElementById("lightbox");
      const wasOpen = lightbox.style.display === "flex";
      lightbox.style.display = "none";
      if (wasOpen && lightboxOpener && document.contains(lightboxOpener)) {
        lightboxOpener.focus();
      }
      lightboxOpener = null;
    }
    function changeImage(direction) {
      currentIndex += direction;
      if (currentIndex < 0) currentIndex = imagensOrdenadas.length - 1;
      if (currentIndex >= imagensOrdenadas.length) currentIndex = 0;
      updateLightboxImage();
      updateReserveLink();
    }
    function updateLightboxImage() {
      showingBody = false;
      document.getElementById("lightbox-img").src = `images/desenho${imagensOrdenadas[currentIndex]}.jpg`;
      updateBodyButton();
      if (desenhosComCorpo[imagensOrdenadas[currentIndex]]) {
        const corpo = new Image();
        corpo.src = `images/corpo/desenho${imagensOrdenadas[currentIndex]}.jpg`;
      }
      document.getElementById("lightbox-counter").textContent = (currentIndex + 1) + " / " + imagensOrdenadas.length;
      // Preload the neighbours so swiping does not wait for a ~300 KB download.
      const prev = imagensOrdenadas[(currentIndex - 1 + imagensOrdenadas.length) % imagensOrdenadas.length];
      const next = imagensOrdenadas[(currentIndex + 1) % imagensOrdenadas.length];
      preloadImage(prev);
      preloadImage(next);
    }
    function preloadImage(num) {
      const img = new Image();
      img.src = `images/desenho${num}.jpg`;
    }

    // Swipe/drag on the lightbox image: the photo follows the finger
    // while dragging, then slides out and the next one slides in.
    (function() {
      const img = document.getElementById("lightbox-img");
      let swipeStartX = null;
      let dragging = false;
      img.addEventListener("pointerdown", function(e) {
        swipeStartX = e.clientX;
        dragging = true;
        img.style.transition = "none";
        // Keep the drag on the image even if the finger/mouse leaves it:
        // without capture, pointerup outside the image would never fire
        // and the photo would stay stuck mid-drag.
        if (img.setPointerCapture) {
          try { img.setPointerCapture(e.pointerId); } catch (err) {}
        }
      });
      img.addEventListener("pointermove", function(e) {
        if (!dragging || swipeStartX === null) return;
        img.style.transform = "translateX(" + (e.clientX - swipeStartX) + "px)";
      });
      function endSwipe(e) {
        if (!dragging || swipeStartX === null) return;
        dragging = false;
        const dx = e.clientX - swipeStartX;
        swipeStartX = null;
        if (Math.abs(dx) > 50) {
          const dir = dx < 0 ? 1 : -1;
          img.style.transition = "transform 0.2s ease";
          img.style.transform = "translateX(" + (dir > 0 ? "-100%" : "100%") + ")";
          setTimeout(function() {
            changeImage(dir);
            img.style.transition = "none";
            img.style.transform = "translateX(" + (dir > 0 ? "100%" : "-100%") + ")";
            requestAnimationFrame(function() {
              requestAnimationFrame(function() {
                img.style.transition = "transform 0.25s ease";
                img.style.transform = "translateX(0)";
                setTimeout(function() { img.style.transition = ""; }, 250);
              });
            });
          }, 200);
        } else {
          img.style.transition = "transform 0.25s ease";
          img.style.transform = "translateX(0)";
          setTimeout(function() { img.style.transition = ""; }, 250);
        }
      }
      img.addEventListener("pointerup", endSwipe);
      img.addEventListener("pointercancel", function() {
        dragging = false;
        swipeStartX = null;
        img.style.transition = "transform 0.25s ease";
        img.style.transform = "translateX(0)";
        setTimeout(function() { img.style.transition = ""; }, 250);
      });
    })();

    // Tattoos lightbox: one photo at a time, no RESERVAR and no
    // availability note — a tattoo photo has no drawing to book.
    // The row photos open here when tapped or Enter/Space.
    const tattooImages = [1, 2, 3, 4, 5, 6];
    let tattooIndex = 0;
    let tattoosLightboxOpener = null;

    function updateTattoosLightboxImage() {
      document.getElementById("tattoos-lightbox-img").src = `images/tatuagens/tattoo-0${tattooImages[tattooIndex]}.jpg`;
      const prev = tattooImages[(tattooIndex - 1 + tattooImages.length) % tattooImages.length];
      const next = tattooImages[(tattooIndex + 1) % tattooImages.length];
      preloadTattooImage(prev);
      preloadTattooImage(next);
    }
    function preloadTattooImage(num) {
      const img = new Image();
      img.src = `images/tatuagens/tattoo-0${num}.jpg`;
    }
    function openTattoosLightbox(i) {
      tattoosLightboxOpener = document.activeElement;
      tattooIndex = i;
      document.getElementById("tattoos-lightbox").style.display = "flex";
      pushLayerState();
      updateTattoosLightboxImage();
      document.getElementById("tattoos-lightbox-img").focus();
    }
    function closeTattoosLightbox() {
      const lightbox = document.getElementById("tattoos-lightbox");
      const wasOpen = lightbox.style.display === "flex";
      lightbox.style.display = "none";
      if (wasOpen && tattoosLightboxOpener && document.contains(tattoosLightboxOpener)) {
        tattoosLightboxOpener.focus();
      }
      tattoosLightboxOpener = null;
    }
    function changeTattooImage(direction) {
      tattooIndex += direction;
      if (tattooIndex < 0) tattooIndex = tattooImages.length - 1;
      if (tattooIndex >= tattooImages.length) tattooIndex = 0;
      updateTattoosLightboxImage();
    }

    // Swipe/drag on the tattoos lightbox image, same as the drawings one.
    (function() {
      const img = document.getElementById("tattoos-lightbox-img");
      let swipeStartX = null;
      let dragging = false;
      img.addEventListener("pointerdown", function(e) {
        swipeStartX = e.clientX;
        dragging = true;
        img.style.transition = "none";
        if (img.setPointerCapture) {
          try { img.setPointerCapture(e.pointerId); } catch (err) {}
        }
      });
      img.addEventListener("pointermove", function(e) {
        if (!dragging || swipeStartX === null) return;
        img.style.transform = "translateX(" + (e.clientX - swipeStartX) + "px)";
      });
      function endSwipe(e) {
        if (!dragging || swipeStartX === null) return;
        dragging = false;
        const dx = e.clientX - swipeStartX;
        swipeStartX = null;
        if (Math.abs(dx) > 50) {
          const dir = dx < 0 ? 1 : -1;
          img.style.transition = "transform 0.2s ease";
          img.style.transform = "translateX(" + (dir > 0 ? "-100%" : "100%") + ")";
          setTimeout(function() {
            changeTattooImage(dir);
            img.style.transition = "none";
            img.style.transform = "translateX(" + (dir > 0 ? "100%" : "-100%") + ")";
            requestAnimationFrame(function() {
              requestAnimationFrame(function() {
                img.style.transition = "transform 0.25s ease";
                img.style.transform = "translateX(0)";
                setTimeout(function() { img.style.transition = ""; }, 250);
              });
            });
          }, 200);
        } else {
          img.style.transition = "transform 0.25s ease";
          img.style.transform = "translateX(0)";
          setTimeout(function() { img.style.transition = ""; }, 250);
        }
      }
      img.addEventListener("pointerup", endSwipe);
      img.addEventListener("pointercancel", function() {
        dragging = false;
        swipeStartX = null;
        img.style.transition = "transform 0.25s ease";
        img.style.transform = "translateX(0)";
        setTimeout(function() { img.style.transition = ""; }, 250);
      });
    })();

    // Clicking the dark area around the photo closes it — no need for the X.
    document.getElementById("tattoos-lightbox").addEventListener("click", function(e) {
      if (e.target === this) closeTopLayerViaBack();
    });

    // Same for the drawings lightbox, but the X stays: the drawing fills
    // most of the screen, so the visible X is the reliable way out and
    // clicking outside is just a second one. Clicks on the drawing, the
    // arrows, the counter or RESERVAR never reach this (target !== backdrop).
    document.getElementById("lightbox").addEventListener("click", function(e) {
      if (e.target === this) closeTopLayerViaBack();
    });

    document.querySelectorAll('.tattoos-row img').forEach(function(el, i) {
      el.addEventListener('click', function() { openTattoosLightbox(i); });
      el.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTattoosLightbox(i); }
      });
    });

    document.querySelectorAll('.waitlist-link[data-action="open-waitlist"]').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        showSection('waitlist');
        document.getElementById("waitlist-section").scrollIntoView({ behavior: "smooth" });
      });
    });

    function applyLanguage(lang) {
      const isPt = lang === "pt";
      const dict = I18N[lang];
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const val = dict[el.dataset.i18n];
        if (val !== undefined) el.innerHTML = val;
      });
      document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
        const val = dict[el.dataset.i18nAriaLabel];
        if (val !== undefined) el.setAttribute('aria-label', val);
      });
      document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const val = dict[el.dataset.i18nAlt];
        if (val !== undefined) el.setAttribute('alt', val);
      });
      document.documentElement.lang = isPt ? "pt-BR" : "en";
      document.getElementById("lang-btn").textContent = isPt ? "EN" : "PT";
      const currentSection = getCurrentSection();
      const galleryToggleBtn = document.getElementById("gallery-toggle-btn");
      galleryToggleBtn.textContent = currentSection === "gallery" ? "INFO" : (isPt ? "DESENHOS" : "DESIGNS");

      // Switching language closes the single accordion, as before.
      const elem = document.getElementById("agendar");
      const btn  = document.getElementById("btn-agendar");
      if (elem) { elem.classList.remove("active"); elem.style.maxHeight = "0px"; }
      if (btn)  btn.setAttribute("aria-expanded", "false");
      updateBodyButton(); // toggle label follows the new language
    }

    function toggleLanguage() {
      const currentLanguage = getCurrentLanguage();
      const wasOpen = document.getElementById("agendar")?.classList.contains("active");
      const newLanguage = currentLanguage === "en" ? "pt" : "en";
      state.language = newLanguage;
      localStorage.setItem("language", newLanguage);
      applyLanguage(newLanguage);
      if (wasOpen) {
        const elem = document.getElementById("agendar");
        const btn  = document.getElementById("btn-agendar");
        if (elem && btn) {
          elem.classList.add("active");
          elem.style.maxHeight = elem.scrollHeight + "px";
          btn.setAttribute("aria-expanded", "true");
        }
      }
      updateReserveLink(); // reserve message follows the new language
    }
    
    function showSection(section, isBack = false) {
      const gallerySection   = document.getElementById("gallery-section");
      const infoSection      = document.getElementById("info");
      const waitlistSection  = document.getElementById("waitlist-section");
      const galleryToggleBtn = document.getElementById("gallery-toggle-btn");
      const customLine       = document.querySelector('.custom-line');
      const lang             = getCurrentLanguage();

      if (!isBack && state.section !== section) {
        state.history.push(state.section);
        pushLayerState();
      }

      gallerySection.classList.add("hidden");
      infoSection.classList.add("hidden");
      waitlistSection.classList.add("hidden");
      customLine.style.display = "none";

      if (section === "gallery") {
        gallerySection.classList.remove("hidden");
        customLine.style.display     = "block";
        galleryToggleBtn.textContent = "INFO";
        document.body.classList.remove("show-back");
      } else if (section === "info") {
        infoSection.classList.remove("hidden");
        galleryToggleBtn.textContent = lang === "en" ? "DESIGNS" : "DESENHOS";
        document.body.classList.add("show-back");
      } else if (section === "waitlist") {
        waitlistSection.classList.remove("hidden");
        galleryToggleBtn.textContent = lang === "en" ? "DESIGNS" : "DESENHOS";
        document.body.classList.add("show-back");
      }

      if (section !== "gallery" && window.scrollY > 0) {
        document.getElementById(section === "info" ? "info" : "waitlist-section").scrollIntoView({ behavior: "smooth" });
      }

      saveSection(section);
    }

    function toggleGalleryInfo() {
      showSection(getCurrentSection() === "gallery" ? "info" : "gallery");
    }

    function toggleAccordion(contentId, triggerEl, options = {}) {
      const content = document.getElementById(contentId);
      const trigger = typeof triggerEl === 'string' ? document.getElementById(triggerEl) : triggerEl;
      const isOpen  = content.classList.contains("active");
      if (isOpen) {
        content.style.maxHeight = content.scrollHeight + "px";
        content.getBoundingClientRect();
        content.style.maxHeight = "0px";
        content.classList.remove("active");
        trigger?.setAttribute("aria-expanded", "false");
      } else {
        content.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
        trigger?.setAttribute("aria-expanded", "true");
        content.addEventListener('transitionend', () => {
          if (content.classList.contains('active')) content.style.maxHeight = 'none';
        }, { once: true });
        if (options.scrollTarget) {
          const y = options.scrollTarget.getBoundingClientRect().top + window.pageYOffset - 150;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    }

    function toggleContato() {
      toggleAccordion(
        'contato-info',
        document.querySelector('.contact-title'),
        { scrollTarget: document.getElementById('contact-section') }
      );
    }

    function togglePhone() {
      const phoneInput = document.querySelector('#phone-field input');
      const isWA = document.getElementById('contato-wa').checked;
      document.getElementById('phone-field').classList.toggle('hidden', !isWA);
      phoneInput.required = isWA;
    }

    function loadState() {
      const lang    = getCurrentLanguage();
      const section = state.section === "landing" ? "gallery" : state.section;
      applyLanguage(lang);
      showSection(section);
      loadFormData('form', 'formData');
      // Sync the phone field with the restored draft: if WhatsApp was the
      // saved contact choice, the field must show (and be required) again.
      togglePhone();
    }
    
    loadState();
    
    document.querySelectorAll('[role="button"]:not(button)').forEach(elem => {
      // Gallery images have their own keydown handler; skip them here
      // so Enter/Space doesn't open the lightbox twice.
      if (elem.closest('.gallery')) return;
      if (!elem.hasAttribute('tabindex')) elem.setAttribute('tabindex', '0');
      elem.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elem.click(); }
      });
    });
    
    function saveFormData(formId, storageKey) {
      const form = document.getElementById(formId);
      if (!form) return;
      const data = {};
      form.querySelectorAll("input, textarea, select").forEach(input => {
        if (input.name === "website") return; // honeypot: never saved in the draft
        if (input.type === "file") return; // never save the file in the draft
        if (input.type === "radio") { if (input.checked) data[input.name] = input.value; }
        else data[input.id] = input.value;
      });
      localStorage.setItem(storageKey, JSON.stringify(data));
    }
    
    function loadFormData(formId, storageKey) {
      const form = document.getElementById(formId);
      if (!form) return;
      const data = JSON.parse(localStorage.getItem(storageKey) || "{}");
      form.querySelectorAll("input, textarea, select").forEach(input => {
        if (input.name === "website") return; // honeypot: never restored from the draft
        if (input.type === "file") return; // files cannot be restored from the draft
        if (input.type === "radio") { if (data[input.name] === input.value) input.checked = true; }
        else if (data[input.id]) input.value = data[input.id];
      });
    }
    
    const form = document.getElementById('form');
    if (form) {
      form.querySelectorAll("input, textarea, select").forEach(input => {
        input.addEventListener('input', () => saveFormData('form', 'formData'));
      });
    }
    
    // Waitlist backend: Forminit (Public mode, no API key).
    // multipart/form-data is required so the reference photo uploads.
    const FORMINIT_ENDPOINT = 'https://forminit.com/f/3tkeuvi6yn5';

    function handleFormSubmit(formId, responseId) {
      const form = document.getElementById(formId);
      const responseContainer = document.getElementById(responseId);
      if (!form || !responseContainer) return;
      const submitButton = form.querySelector('button[type="submit"]');
      let isSubmitting = false;
      form.addEventListener('submit', function(event) {
        event.preventDefault();
        if (isSubmitting) return;
        // Messages follow the current language, read fresh at submit time.
        const dict = I18N[getCurrentLanguage()];
        const submitLabel = dict["form.submit"];
        // Honeypot anti-spam: bots fill the hidden "website" field.
        // Send nothing; fake success so the bot cannot tell it was blocked.
        const honeypot = form.querySelector('[name="website"]');
        if (honeypot && honeypot.value) {
          responseContainer.innerHTML = `<p class="form-msg form-msg--success">&#10003; ${dict["form.success"]}</p>`;
          form.reset();
          localStorage.removeItem('formData');
          return;
        }
        isSubmitting = true;
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = dict["form.sending"];
        }
        responseContainer.innerHTML = `<p class="form-msg form-msg--sending">${dict["form.sending"]}</p>`;
        const formData = new FormData(form);
        formData.delete('website'); // honeypot: never sent to Forminit
        // Drop empty optional fields so blank typed fields (e.g. age) are not sent.
        [...formData.keys()].forEach(key => {
          const value = formData.get(key);
          if (typeof value === 'string' && value.trim() === '') formData.delete(key);
        });
        fetch(FORMINIT_ENDPOINT, { method: 'POST', body: formData })
          .then(response => {
            if (!response.ok) throw new Error('Forminit error: ' + response.status);
          })
          .then(() => {
            responseContainer.innerHTML = `<p class="form-msg form-msg--success">&#10003; ${dict["form.success"]}</p>`;
            form.reset();
            localStorage.removeItem('formData');
            if (submitButton) submitButton.textContent = submitLabel;
            // Button stays disabled: the signup already went through.
          })
          .catch(() => {
            responseContainer.innerHTML = `<p class="form-msg form-msg--error">&#10007; ${dict["form.error"]}</p>`;
            isSubmitting = false;
            if (submitButton) {
              submitButton.disabled = false;
              submitButton.textContent = submitLabel;
            }
          });
      });
    }

    handleFormSubmit('form', 'form-response');
