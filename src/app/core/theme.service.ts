import { DOCUMENT } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type HeroDirection = 'editorial' | 'marquee' | 'canvas';
export type DisplayFont = 'bodoni' | 'dmserif' | 'instrument';
export type BackgroundFX = 'curves' | 'grid' | 'none';
export type ColorScheme = 'dark' | 'light';

/** Tri-color palette: green (primary accent), purple and pink. */
export const PALETTE = ['#ff2bd6', '#b26bff', '#ff5cb0'] as const;
/** Deeper variants that stay legible on light paper. */
export const LIGHT_PALETTE = ['#d4108f', '#7b3fe4', '#d4207a'] as const;

/** Default (dark) accent. */
const DEFAULT_ACCENT = PALETTE[0];
const LIGHT_ACCENT = LIGHT_PALETTE[0];
/** localStorage key for the persisted color scheme. */
const SCHEME_KEY = 'gm-portfolio-scheme';

/**
 * Single source of truth for the theme. Replaces the prototype's dev-only
 * "Tweaks" panel: the defaults below are taken verbatim from tweaks.js, and an
 * `effect()` reflects each signal onto <body> as a `data-*` attribute (or sets
 * `--accent`) exactly like the prototype did — so the ported CSS works as-is.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly heroDirection = signal<HeroDirection>('editorial');
  readonly displayFont = signal<DisplayFont>('bodoni');
  readonly backgroundFX = signal<BackgroundFX>('curves');
  readonly accent = signal<string>(DEFAULT_ACCENT);
  /** Full palette for the active scheme (green, purple, pink). */
  readonly palette = computed<readonly string[]>(() =>
    this.colorScheme() === 'light' ? LIGHT_PALETTE : PALETTE,
  );
  readonly tagline = signal<string>('services, platforms, systems, applications');
  readonly motion = signal<boolean>(true);
  readonly grain = signal<boolean>(true);

  /**
   * Light / dark palette. Persisted to localStorage and, on first visit, seeded
   * from the OS `prefers-color-scheme`. Defaults to dark (the design's native
   * look) during SSR and when no preference can be read.
   */
  readonly colorScheme = signal<ColorScheme>(this.readInitialScheme());

  constructor() {
    // Reflect theme state onto <body> / :root, guarded for SSR.
    effect(() => {
      if (!this.isBrowser) {
        return;
      }
      const body = this.document.body;
      const root = this.document.documentElement;
      const scheme = this.colorScheme();

      body.setAttribute('data-hero', this.heroDirection());
      body.setAttribute('data-font', this.displayFont());
      body.setAttribute('data-bg', this.backgroundFX());
      body.setAttribute('data-motion', this.motion() ? 'on' : 'off');
      body.setAttribute('data-grain', this.grain() ? 'on' : 'off');
      body.setAttribute('data-theme', scheme);

      // Remap the pale default chartreuse to a legible lime on light paper.
      const accent =
        scheme === 'light' && this.accent() === DEFAULT_ACCENT ? LIGHT_ACCENT : this.accent();
      root.style.setProperty('--accent', accent);
      const pal = scheme === 'light' ? LIGHT_PALETTE : PALETTE;
      root.style.setProperty('--accent-2', pal[1]);
      root.style.setProperty('--accent-3', pal[2]);

      this.persistScheme(scheme);
      this.syncMetaThemeColor(scheme);
    });
  }

  /** Flip between the light and dark palettes. */
  toggleColorScheme(): void {
    this.colorScheme.update((s) => (s === 'dark' ? 'light' : 'dark'));
  }

  /** Read the persisted scheme, else the OS preference, else dark. */
  private readInitialScheme(): ColorScheme {
    if (!this.isBrowser) {
      return 'dark';
    }
    try {
      const saved = localStorage.getItem(SCHEME_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      /* localStorage blocked (private mode) — fall through to OS preference */
    }
    const prefersLight =
      this.document.defaultView?.matchMedia('(prefers-color-scheme: light)').matches ?? false;
    return prefersLight ? 'light' : 'dark';
  }

  private persistScheme(scheme: ColorScheme): void {
    try {
      localStorage.setItem(SCHEME_KEY, scheme);
    } catch {
      /* ignore write failures */
    }
  }

  /** Keep the browser chrome (address bar) color in step with the theme. */
  private syncMetaThemeColor(scheme: ColorScheme): void {
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', scheme === 'light' ? '#e2e8ee' : '#0b0c0a');
  }
}
