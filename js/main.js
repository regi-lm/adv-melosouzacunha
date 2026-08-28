import { initNavigation } from './navigation.js';
import { initForm } from './form.js';
import { initFAQ } from './faq.js';
import { initAnimations } from './animations.js';
initNavigation();
initForm();
initFAQ();
document.getElementById('year').textContent = new Date().getFullYear();
// Motion failure must never prevent navigation, form validation, or readable content.
try { initAnimations(); } catch { document.querySelector('.intro')?.classList.remove('active'); }
