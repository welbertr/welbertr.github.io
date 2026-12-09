    const flashData = {};

    const state = {
      section:      sessionStorage.getItem("section") || "gallery",
      language:     localStorage.getItem("language")  || "pt",
      currentImage: 0,
      history:      []
    };
    function getCurrentSection()  { return state.section; }
    function getCurrentLanguage() { return state.language; }
    function saveSection(s)       { state.section = s; sessionStorage.setItem("section", s); }

    function handleBack() {
      if (state.history.length > 0) {
        const prev = state.history.pop();
        showSection(prev, true);
      }
    }

    function openSobre(lang) {
      const isPt = (lang || getCurrentLanguage()) === 'pt';
      document.getElementById('sobre-overlay-text-pt').style.display = isPt ? '' : 'none';
      document.getElementById('sobre-overlay-text-en').style.display = isPt ? 'none' : '';
      // inline footer (mobile/tablet)
      document.getElementById('sobre-footer-role-pt').style.display  = isPt ? '' : 'none';
      document.getElementById('sobre-footer-role-en').style.display  = isPt ? 'none' : '';
      // side footer (desktop)
      document.getElementById('sobre-footer-role-pt-side').style.display = isPt ? '' : 'none';
      document.getElementById('sobre-footer-role-en-side').style.display = isPt ? 'none' : '';
      document.getElementById('sobre-close-btn').textContent = isPt ? 'FECHAR' : 'CLOSE';
      const activeText = document.getElementById(isPt ? 'sobre-overlay-text-pt' : 'sobre-overlay-text-en');
      activeText.querySelectorAll('p').forEach(p => {
        p.style.animation = 'none';
        p.offsetHeight;
        p.style.animation = '';
      });
      document.getElementById('sobre-overlay').style.display = 'block';
      document.documentElement.style.overflow = 'hidden';
    }
    function closeSobre() {
      document.getElementById('sobre-overlay').style.display = 'none';
      document.documentElement.style.overflow = '';
    }

    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") {
        closeSobre();
        closeFlash();
        closeLightbox();
      }
      if (document.getElementById("lightbox").style.display === "flex") {
        if (e.key === "ArrowLeft")  changeImage(-1);
        if (e.key === "ArrowRight") changeImage(1);
      }
    });

    if (window.location.search.includes('fbclid')) {
      const url = new URL(window.location);
      url.searchParams.delete('fbclid');
      history.replaceState(null, '', url.pathname + url.search);
    }

    function openFlash(num) {
      const data = flashData[num];
      if (!data) { openLightbox(num); return; }
      document.getElementById("flash-main-img").src = `images/desenho${num}.jpg`;
      document.getElementById("flash-main-img").alt = data.nome;
      document.getElementById("flash-title").textContent = data.nome;
      document.getElementById("flash-size").textContent = data.tamanho;
      document.getElementById("flash-price").textContent = data.valor;
      const status = document.getElementById("flash-status");
      status.textContent = data.disponivel ? "Disponível" : "Reservado";
      status.className = "flash-status " + (data.disponivel ? "available" : "reserved");
      const mockupsEl = document.getElementById("flash-mockups");
      mockupsEl.innerHTML = "";
      (data.mockups || []).slice(0, 2).forEach(src => {
        const img = document.createElement("img");
        img.src = src; img.alt = "Referência";
        img.onerror = function() { this.remove(); };
        mockupsEl.appendChild(img);
      });
      const cta = document.getElementById("flash-cta");
      if (data.disponivel) {
        const msg = encodeURIComponent(`Olá! Tenho interesse no flash "${data.nome}" (${data.tamanho}).`);
        cta.href = `https://wa.me/5531920022832?text=${msg}`;
        cta.className = "flash-cta";
        cta.textContent = "Reservar este flash";
      } else {
        cta.removeAttribute("href");
        cta.className = "flash-cta reserved";
        cta.textContent = "Reservado";
      }
      document.getElementById("flash-modal").style.display = "flex";
      document.documentElement.style.overflow = "hidden";
    }

    function closeFlash() {
      document.getElementById("flash-modal").style.display = "none";
      document.documentElement.style.overflow = "";
    }
    function handleFlashOverlayClick(e) {
      if (e.target === document.getElementById("flash-modal")) closeFlash();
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
      const isFlash = flashData.hasOwnProperty(num);
      const wrapper = document.createElement('div');
      wrapper.className = 'gallery-item';
      const img = document.createElement('img');
      const src = `images/thumbs/desenho${num}.jpg`;
      const fullSrc = `images/desenho${num}.jpg`;
      img.alt = isFlash ? (flashData[num].nome || `Flash ${num}`) : `Desenho ${num}`;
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
      img.onclick = () => isFlash ? openFlash(num) : openLightbox(num);
      // Keyboard access: the image is a button-like control.
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', img.alt);
      img.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          isFlash ? openFlash(num) : openLightbox(num);
        }
      });
      wrapper.appendChild(img);
      if (isFlash) {
        const badge = document.createElement('span');
        badge.className = 'flash-badge';
        badge.textContent = 'Flash';
        wrapper.appendChild(badge);
      }
      galleryFragment.appendChild(wrapper);
      if (lazyImageObserver) lazyImageObserver.observe(img);
    });
    galleryContainer.appendChild(galleryFragment);
    
    let currentIndex = 0;
    let lightboxOpener = null;

    function updateReserveLink() {
      const num = imagensOrdenadas[currentIndex];
      const imageUrl = `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, '')}/images/desenho${num}.jpg`;
      const isPt = getCurrentLanguage() === "pt";
      const msg = isPt
        ? `Olá, tenho interesse em agendar uma tatuagem. Segue o desenho: ${imageUrl}`
        : `Hi, I'm interested in booking a tattoo. Here's the design: ${imageUrl}`;
      document.getElementById("lightbox-reserve-btn").href =
        `https://wa.me/5531920022832?text=${encodeURIComponent(msg)}`;
    }

    function openLightbox(num) {
      lightboxOpener = document.activeElement;
      currentIndex = imagensOrdenadas.indexOf(num);
      document.getElementById("lightbox").style.display = "flex";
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
      document.getElementById("lightbox-img").src = `images/desenho${imagensOrdenadas[currentIndex]}.jpg`;
    }
    
    document.querySelectorAll('.waitlist-link[data-action="open-waitlist"]').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        showSection('waitlist');
        document.getElementById("waitlist-section").scrollIntoView({ behavior: "smooth" });
      });
    });

    const accordionMapping = {
      "agendar": { pt: "agendar-pt", en: "agendar-en", btnPt: "btn-agendar-pt", btnEn: "btn-agendar-en" }
    };

    function applyLanguage(lang) {
      const isPt = lang === "pt";
      const currentSection = getCurrentSection();
      document.getElementById("content-pt").classList.toggle("hidden", !isPt);
      document.getElementById("content-en").classList.toggle("hidden", isPt);
      document.getElementById("waitlist-form-pt").classList.toggle("hidden", !isPt);
      document.getElementById("waitlist-form-en").classList.toggle("hidden", isPt);
      document.getElementById("lang-btn").textContent = isPt ? "EN" : "PT";
      const reserveBtn = document.getElementById("lightbox-reserve-btn");
      if (reserveBtn) reserveBtn.textContent = isPt ? "RESERVAR" : "BOOK";
      const availNote = document.getElementById("lightbox-availability-note");
      if (availNote) availNote.textContent = isPt ? "Disponibilidade sob consulta." : "Availability upon request.";

      const galleryToggleBtn = document.getElementById("gallery-toggle-btn");
      galleryToggleBtn.textContent = currentSection === "gallery" ? "INFO" : (isPt ? "DESENHOS" : "DESIGNS");

      Object.keys(accordionMapping).forEach(key => {
        ["pt", "en"].forEach(l => {
          const elemId = accordionMapping[key][l];
          const btnKey = l === "pt" ? "btnPt" : "btnEn";
          const btnId  = accordionMapping[key][btnKey];
          const elem = document.getElementById(elemId);
          const btn  = document.getElementById(btnId);
          if (elem) { elem.classList.remove("active"); elem.style.maxHeight = "0px"; }
          if (btn)  btn.setAttribute("aria-expanded", "false");
        });
      });
    }

    function toggleLanguage() {
      const currentLanguage = getCurrentLanguage();
      const activeAccordions = [];
      Object.keys(accordionMapping).forEach(key => {
        const id = currentLanguage === "pt" ? accordionMapping[key].pt : accordionMapping[key].en;
        if (document.getElementById(id)?.classList.contains("active")) activeAccordions.push(key);
      });
      const newLanguage = currentLanguage === "en" ? "pt" : "en";
      state.language = newLanguage;
      localStorage.setItem("language", newLanguage);
      document.documentElement.lang = newLanguage === "pt" ? "pt-BR" : "en";
      applyLanguage(newLanguage);
      activeAccordions.forEach(key => {
        const id    = newLanguage === "pt" ? accordionMapping[key].pt    : accordionMapping[key].en;
        const btnId = newLanguage === "pt" ? accordionMapping[key].btnPt : accordionMapping[key].btnEn;
        const elem  = document.getElementById(id);
        const btn   = document.getElementById(btnId);
        if (elem && btn) {
          elem.classList.add("active");
          elem.style.maxHeight = elem.scrollHeight + "px";
          btn.setAttribute("aria-expanded", "true");
        }
      });
      const formKey    = newLanguage === "pt" ? "form-pt"    : "form-en";
      const storageKey = newLanguage === "pt" ? "formDataPT" : "formDataEN";
      loadFormData(formKey, storageKey);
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

    function togglePhone(lang) {
      const fieldId = lang === 'pt' ? 'phone-field-pt' : 'phone-field-en';
      const waId    = lang === 'pt' ? 'contato-wa'     : 'contact-wa-en';
      const phoneInput = document.querySelector(`#${fieldId} input`);
      const isWA = document.getElementById(waId).checked;
      document.getElementById(fieldId).classList.toggle('hidden', !isWA);
      phoneInput.required = isWA;
    }

    function loadState() {
      const lang    = getCurrentLanguage();
      const section = state.section === "landing" ? "gallery" : state.section;
      applyLanguage(lang);
      showSection(section);
      const formKey    = lang === "pt" ? "form-pt"    : "form-en";
      const storageKey = lang === "pt" ? "formDataPT" : "formDataEN";
      loadFormData(formKey, storageKey);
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
    
    const formPT = document.getElementById('form-pt');
    if (formPT) {
      formPT.querySelectorAll("input, textarea, select").forEach(input => {
        input.addEventListener('input', () => saveFormData('form-pt', 'formDataPT'));
      });
    }
    const formEN = document.getElementById('form-en');
    if (formEN) {
      formEN.querySelectorAll("input, textarea, select").forEach(input => {
        input.addEventListener('input', () => saveFormData('form-en', 'formDataEN'));
      });
    }
    
    // Waitlist backend: Forminit (Public mode, no API key).
    // multipart/form-data is required so the reference photo uploads.
    const FORMINIT_ENDPOINT = 'https://forminit.com/f/3tkeuvi6yn5';

    function handleFormSubmit(formId, responseId, messages) {
      const form = document.getElementById(formId);
      const responseContainer = document.getElementById(responseId);
      if (!form || !responseContainer) return;
      const submitButton = form.querySelector('button[type="submit"]');
      const originalButtonText = submitButton ? submitButton.textContent : '';
      let isSubmitting = false;
      form.addEventListener('submit', function(event) {
        event.preventDefault();
        if (isSubmitting) return;
        // Honeypot anti-spam: bots fill the hidden "website" field.
        // Send nothing; fake success so the bot cannot tell it was blocked.
        const honeypot = form.querySelector('[name="website"]');
        if (honeypot && honeypot.value) {
          responseContainer.innerHTML = `<p style="color: green; font-size: 16px;">&#10003; ${messages.success}</p>`;
          form.reset();
          localStorage.removeItem(formId === 'form-pt' ? 'formDataPT' : 'formDataEN');
          return;
        }
        isSubmitting = true;
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = messages.sending;
        }
        responseContainer.innerHTML = `<p style="color: #555;">${messages.sending}</p>`;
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
            responseContainer.innerHTML = `<p style="color: green; font-size: 16px;">&#10003; ${messages.success}</p>`;
            form.reset();
            localStorage.removeItem(formId === 'form-pt' ? 'formDataPT' : 'formDataEN');
            if (submitButton) submitButton.textContent = originalButtonText;
            // Button stays disabled: the signup already went through.
          })
          .catch(() => {
            responseContainer.innerHTML = `<p style="color: red; font-size: 16px;">&#10007; ${messages.error}</p>`;
            isSubmitting = false;
            if (submitButton) {
              submitButton.disabled = false;
              submitButton.textContent = originalButtonText;
            }
          });
      });
    }
    
    handleFormSubmit('form-pt', 'form-response-pt', {
      success: "Inscrição recebida. Entrarei em contato assim que houver datas na sua região.",
      error:   "Houve um problema ao enviar sua inscrição. Por favor, tente novamente.",
      sending: "Enviando..."
    });
    handleFormSubmit('form-en', 'form-response-en', {
      success: "You're on the list. I'll reach out as soon as dates are available in your area.",
      error:   "There was an error submitting your form. Please try again.",
      sending: "Sending..."
    });
