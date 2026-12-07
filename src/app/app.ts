import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'nova-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#contenido">Saltar al contenido</a>

    <header class="site-header" role="banner">
      <div class="container header-inner">
        <a class="brand" routerLink="/" aria-label="NOVA Store, ir al inicio">
          <svg class="brand-logo" viewBox="0 0 40 40" role="img" aria-label="NOVA Store">
            <defs>
              <linearGradient id="nova-mark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#2f8a9d" />
                <stop offset="1" stop-color="#0f4d5a" />
              </linearGradient>
            </defs>
            <rect width="40" height="40" rx="10" fill="url(#nova-mark)" />
            <path d="M12 28V12h3.5l8.9 10.7V12H28v16h-3.5l-8.9-10.7V28z" fill="#ffffff" />
          </svg>
          <span class="brand-wordmark">NOVA STORE</span>
        </a>
        <nav class="site-nav" aria-label="Navegación principal">
          <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">Catálogo</a>
        </nav>
      </div>
    </header>

    <main id="contenido" class="site-main" role="main">
      <div class="container">
        <router-outlet />
      </div>
    </main>

    <footer class="site-footer" role="contentinfo">
      <div class="container footer-inner">
        <p class="footer-tagline">NOVA Store — Productos que inspiran tu día a día.</p>
        <p class="footer-caption">© {{ year }} NOVA Store. Demostración técnica.</p>
      </div>
    </footer>
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      }

      .skip-link {
        position: absolute;
        left: var(--space-4);
        top: -100px;
        z-index: 100;
        background: var(--color-primary);
        color: var(--color-white);
        padding: var(--space-2) var(--space-4);
        border-radius: var(--radius-sm);
        transition: top 0.2s ease;
      }

      .skip-link:focus {
        top: var(--space-4);
      }

      .site-header {
        position: sticky;
        top: 0;
        z-index: 50;
        background: var(--color-white);
        border-bottom: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
      }

      .header-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-4);
        min-height: var(--header-height);
      }

      .brand {
        display: inline-flex;
        align-items: center;
        gap: var(--space-3);
        min-width: 0;
        text-decoration: none;
      }

      .brand:hover {
        text-decoration: none;
      }

      .brand-logo {
        flex: 0 0 auto;
        width: 40px;
        height: 40px;
        border-radius: var(--radius-sm);
      }

      .brand-wordmark {
        font-weight: 800;
        letter-spacing: 0.08em;
        font-size: 1.125rem;
        color: var(--color-primary);
        white-space: nowrap;
      }

      .site-nav {
        display: flex;
        gap: var(--space-5);
      }

      .site-nav a {
        color: var(--color-text);
        font-weight: 600;
        padding: var(--space-2) 0;
        border-bottom: 2px solid transparent;
      }

      .site-nav a:hover,
      .site-nav a.is-active {
        color: var(--color-primary);
        border-bottom-color: var(--color-secondary);
        text-decoration: none;
      }

      .site-main {
        flex: 1 0 auto;
        padding-block: var(--space-7);
      }

      .site-footer {
        background: var(--color-primary);
        color: var(--color-white);
        padding-block: var(--space-6);
      }

      .footer-inner {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
      }

      .footer-tagline {
        font-weight: 600;
      }

      .footer-caption {
        font-size: var(--font-caption);
        color: var(--color-white);
        opacity: 0.8;
      }

      @media (max-width: 768px) {
        .header-inner {
          min-height: 64px;
          flex-wrap: wrap;
          padding-block: var(--space-3);
        }

        .brand-wordmark {
          font-size: 1rem;
        }

        .site-main {
          padding-block: var(--space-6);
        }
      }
    `
  ]
})
export class App {
  readonly year = new Date().getFullYear();
}
