import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

interface Degree {
  start: string;
  end: string;
  title: string;
  school: string;
  location: string;
  link?: { label: string; url: string };
}

@Component({
  selector: 'app-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <section class="section" id="education">
      <div class="shell">
        <div class="section-head">
          <span class="idx">05</span>
          <h2>Education</h2>
        </div>
        <div class="tl">
          @for (degree of degrees; track degree.title) {
            <article class="tl-item r">
              <div class="tl-when">
                {{ degree.start }}<br />
                {{ degree.end }}
              </div>
              <div class="tl-main">
                <div class="co co--sm">{{ degree.title }}</div>
                <p class="role">{{ degree.school }}</p>
              </div>
              <div class="tl-tags">
                <span class="chip">{{ degree.location }}</span>
                @if (degree.link) {
                  <a class="chip" [href]="degree.link.url" target="_blank" rel="noopener">
                    {{ degree.link.label }} ↗
                  </a>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  protected readonly degrees: Degree[] = [
    {
      start: 'Sep 2012',
      end: 'Feb 2014',
      title: 'MSc Technologies and Management of Information and Communication Systems',
      school: 'University of Aegean',
      location: 'Samos, Greece',
      link: {
        label: 'Publication',
        url: 'http://ieeexplore.ieee.org/abstract/document/7038797',
      },
    },
    {
      start: 'Feb 2007',
      end: 'Jun 2012',
      title: 'BSc Computer Science & Telecommunication Engineering',
      school: 'Technological Education Institute of Larissa',
      location: 'Larissa, Greece',
    },
  ];
}
