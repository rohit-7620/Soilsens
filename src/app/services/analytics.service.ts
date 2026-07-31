import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

declare let gtag: Function;

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private initialized = false;

  init(trackingId: string): void {
    if (!trackingId || this.initialized) return;

    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
    script.async = true;
    document.head.appendChild(script);

    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).gtag = function () {
      (window as any).dataLayer.push(arguments);
    };
    gtag('js', new Date());
    gtag('config', trackingId, { send_page_view: false });
    this.initialized = true;
  }

  trackPageView(url: string): void {
    if (!this.initialized) return;
    gtag('config', environment.gaTrackingId, { page_path: url });
  }

  trackEvent(action: string, category: string, label?: string, value?: number): void {
    if (!this.initialized) return;
    gtag('event', action, {
      event_category: category,
      event_label: label,
      value
    });
  }
}
