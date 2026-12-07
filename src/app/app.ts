import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'nova-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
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

      img.brand-logo {
        display: block;
        width: auto;
        height: 40px;
        border-radius: 0;
        object-fit: contain;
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

        img.brand-logo {
          height: 32px;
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
  readonly logoFailed = signal(false);

  onLogoError(): void {
    this.logoFailed.set(true);
  }
}
