import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <footer class="footer" id="contact">
      <div class="shell">
        <div class="footer__big r">
          Let's build
          <span class="serif ital accent">something</span>
          <a href="mailto:dim.kasiaras@gmail.com">— get in touch</a>
        </div>
        <div class="footer__contact r">
          <a class="footer__detail" href="mailto:dim.kasiaras@gmail.com">dim.kasiaras@gmail.com</a>
          <a class="footer__detail" href="tel:+306983203139">+30 6983203139</a>
          <div class="footer__social">
            <a href="https://www.instagram.com/kasiarakos/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=100005171832930" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/dimitrios-kasiaras-9753a186/" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <line x1="8" y1="11" x2="8" y2="16.5" />
                <circle cx="8" cy="7.8" r="0.6" fill="currentColor" />
                <path d="M12 16.5v-5.5M12 13.5c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5v3" />
              </svg>
            </a>
          </div>
        </div>
        <div class="footer__row">
          <span>© 2026 Dimitris Kasiaras — Senior Software Engineer</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
