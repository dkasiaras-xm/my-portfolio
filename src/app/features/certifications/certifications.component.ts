import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

interface Certification {
  date: string;
  name: string;
  issuer: string;
  url: string;
}

@Component({
  selector: 'app-certifications',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <section class="section" id="certifications">
      <div class="shell">
        <div class="section-head">
          <span class="idx">04</span>
          <h2>Certifications</h2>
        </div>
        <div class="tl">
          @for (cert of certifications; track cert.name) {
            <article class="tl-item r">
              <div class="tl-when">{{ cert.date }}</div>
              <div class="tl-main">
                <div class="co">{{ cert.name }}</div>
                <p class="role">{{ cert.issuer }}</p>
              </div>
              <div class="tl-tags">
                <a class="chip" [href]="cert.url" target="_blank" rel="noopener">Verify ↗</a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class CertificationsComponent {
  protected readonly certifications: Certification[] = [
    {
      date: 'Jun 2020',
      name: 'Spring Professional',
      issuer: 'Pivotal Software, Inc.',
      url: 'http://bcert.me/sfoonebjq',
    },
    {
      date: 'Sep 2018',
      name: 'Oracle Certified Professional, Java SE 8 Programmer',
      issuer: 'Oracle',
      url: 'https://www.youracclaim.com/badges/64997126-335f-4910-8b97-1382b0267edc/linked_in_profile',
    },
  ];
}
