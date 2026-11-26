import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ThemeService } from '../../core/theme.service';

interface NavLink {
  id: string;
  num: string;
  label: string;
  cta?: boolean;
}

@Component({
  selector: 'app-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="progress" [style.width.%]="progress()"></div>

    <nav class="nav" [class.shrink]="shrink()" id="nav">
      <a class="nav__brand" href="#top">
        kasiarakos
        <span class="mono">GM&nbsp;·&nbsp;'26</span>
      </a>
      <div class="nav__links">
        @for (link of links; track link.id) {
          <a
            [href]="'#' + link.id"
            [class.cta]="link.cta"
            [class.active]="activeId() === link.id">
            <span class="num">{{ link.num }}</span>{{ link.label }}
          </a>
        }

        <button
          type="button"
          class="theme-toggle"
          role="switch"
          [attr.aria-checked]="isLight()"
          [attr.aria-label]="isLight() ? 'Switch to dark theme' : 'Switch to light theme'"
          [title]="isLight() ? 'Switch to dark theme' : 'Switch to light theme'"
          (click)="theme.toggleColorScheme()">
          <span class="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
          </span>
          <span class="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path
                d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </span>
          <span class="theme-toggle__thumb" aria-hidden="true"></span>
        </button>
      </div>
    </nav>
  `,
})
export class NavComponent {
  private readonly document = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly theme = inject(ThemeService);

  protected readonly shrink = signal(false);
  protected readonly progress = signal(0);
  protected readonly activeId = signal<string>('');
  protected readonly isLight = computed(() => this.theme.colorScheme() === 'light');

  protected readonly links: NavLink[] = [
    { id: 'about', num: '01', label: 'About' },
    { id: 'skills', num: '02', label: 'Stack' },
    { id: 'experience', num: '03', label: 'Work' },
    { id: 'certifications', num: '04', label: 'Certs' },
    { id: 'education', num: '05', label: 'Edu' },
    { id: 'contact', num: '06', label: 'Contact', cta: true },
  ];

  constructor() {
    if (!this.isBrowser) {
      return;
    }
    afterNextRender(() => this.wire());
  }

  private wire(): void {
    const onScroll = () => {
      const st = window.scrollY || this.document.documentElement.scrollTop;
      this.shrink.set(st > 40);
      const h = this.document.documentElement.scrollHeight - window.innerHeight;
      this.progress.set(h > 0 ? (st / h) * 100 : 0);
    };
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', onScroll, { passive: true });
    });
    onScroll();

    // Active section — IntersectionObserver mirroring the prototype's margins.
    const sections = this.links
      .map((l) => this.document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            this.activeId.set(en.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    });
  }
}
