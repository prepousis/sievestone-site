/* Sievestone site script */

// ---------------------------------------------------------------------------
// Google Analytics: paste your own GA4 measurement ID here (looks like
// "G-AB12CD34EF"). While it is empty, no analytics load and no cookie banner
// is shown.
// ---------------------------------------------------------------------------
const GA_MEASUREMENT_ID = '';

document.addEventListener('DOMContentLoaded', () => {
    const mainMenu = document.querySelector('.mainmenu');
    const headerSection = document.querySelector('#header');
    const contactSection = document.querySelector('#contact');
    const menuToggle = document.querySelector('.show-mob-menu');
    const menuButton = menuToggle.querySelector('button');
    const isDesktop = () => window.innerWidth > 1023;

    const setMenu = (open) => {
        mainMenu.classList.toggle('open', open);
        menuButton.setAttribute('aria-expanded', String(open));
    };

    document.getElementById('year').textContent = new Date().getFullYear();

    // --- Logo colour over the dark contact section, menu auto-open on the hero ---
    const topLine = { root: null, threshold: 0, rootMargin: '-1% 0px -99% 0px' };

    new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            mainMenu.classList.toggle('white', entry.isIntersecting || entry.boundingClientRect.top <= 0);
        });
    }, topLine).observe(contactSection);

    new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!isDesktop()) return; // on small screens the menu only opens on tap
            menuToggle.classList.remove('up');
            setMenu(entry.isIntersecting);
        });
    }, topLine).observe(headerSection);

    menuButton.addEventListener('click', () => {
        const open = !mainMenu.classList.contains('open');
        setMenu(open);
        menuToggle.classList.toggle('up', open);
    });

    mainMenu.querySelectorAll('ul a').forEach((link) => {
        link.addEventListener('click', () => {
            setMenu(false);
            menuToggle.classList.remove('up');
        });
    });

    document.querySelector('.logo-link').addEventListener('click', (ev) => {
        ev.preventDefault();
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        history.replaceState(null, '', window.location.pathname + window.location.search);
    });

    // --- About tabs ---
    const tabs = document.querySelectorAll('.tabbed-menu .item');
    const panels = document.querySelectorAll('.about-text-space');
    tabs.forEach((tab) => {
        tab.querySelector('button').addEventListener('click', () => {
            tabs.forEach((t) => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.querySelector('button').setAttribute('aria-selected', String(active));
            });
            panels.forEach((panel) => panel.classList.toggle('active', panel.id === tab.dataset.item));
        });
    });

    // --- Portfolio carousel ---
    const items = document.querySelector('.portfolio-items');
    const prevBtn = document.querySelector('.controls .prev');
    const nextBtn = document.querySelector('.controls .next');
    const step = () => {
        const first = items.querySelector('.item');
        const gap = parseFloat(getComputedStyle(first.parentElement).columnGap) || 0;
        return first.getBoundingClientRect().width + gap;
    };
    const updateControls = () => {
        const max = items.scrollWidth - items.clientWidth;
        prevBtn.classList.toggle('inactive', items.scrollLeft <= 5);
        nextBtn.classList.toggle('inactive', items.scrollLeft >= max - 5);
    };
    prevBtn.addEventListener('click', () => items.scrollBy({ left: -step(), behavior: 'smooth' }));
    nextBtn.addEventListener('click', () => items.scrollBy({ left: step(), behavior: 'smooth' }));
    items.addEventListener('scroll', updateControls);
    window.addEventListener('load', updateControls);
    window.addEventListener('resize', updateControls);

    // --- Legal dialog (terms, privacy, cookies) ---
    const dialog = document.getElementById('legal-dialog');
    const dialogContent = dialog.querySelector('.dialog-content');
    document.querySelectorAll('.module-link').forEach((link) => {
        link.addEventListener('click', () => {
            const tpl = document.getElementById('tpl-' + link.dataset.module);
            dialogContent.replaceChildren(tpl.content.cloneNode(true));
            dialog.showModal();
            dialog.scrollTop = 0;
        });
    });
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (ev) => {
        if (ev.target === dialog) dialog.close(); // click on the backdrop
    });

    // --- Analytics consent ---
    const banner = document.getElementById('consent');
    const CONSENT_KEY = 'sievestone-analytics-consent';
    const readConsent = () => { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } };
    const saveConsent = (v) => { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) { /* private mode */ } };

    let gaLoaded = false;
    const loadAnalytics = () => {
        if (gaLoaded || !GA_MEASUREMENT_ID) return;
        gaLoaded = true;
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
        document.head.appendChild(s);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', GA_MEASUREMENT_ID);
    };

    if (GA_MEASUREMENT_ID) {
        const choice = readConsent();
        if (choice === 'granted') loadAnalytics();
        else if (choice !== 'denied') banner.hidden = false;
    }
    banner.querySelectorAll('[data-consent]').forEach((btn) => {
        btn.addEventListener('click', () => {
            saveConsent(btn.dataset.consent);
            banner.hidden = true;
            if (btn.dataset.consent === 'granted') loadAnalytics();
            else if (gaLoaded) window.location.reload(); // stop analytics already running
        });
    });
    dialogContent.addEventListener('click', (ev) => {
        if (!ev.target.closest('.consent-reset')) return;
        dialog.close();
        banner.hidden = false;
    });
});
