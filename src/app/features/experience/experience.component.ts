import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { IndustryEmblemComponent, Industry } from './industry-emblem.component';

interface Chip {
  label: string;
  solid?: boolean;
}

interface TimelineEntry {
  start: string;
  end: string;
  present?: boolean;
  company: string;
  role: string;
  industry: Industry;
  /** modifier class on `.tl-icon` that drives the hover animation */
  iconModifier: string;
  chips: Chip[];
}

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective, IndustryEmblemComponent],
  template: `
    <section class="section" id="experience">
      <div class="shell">
        <div class="section-head">
          <span class="idx">03</span>
          <h2>Experience</h2>
        </div>
        <div class="tl">
          @for (entry of entries; track $index) {
            <article class="tl-item r">
              <div class="tl-when">
                {{ entry.start }}<br />
                @if (entry.present) {
                  <span class="now">{{ entry.end }}</span>
                } @else {
                  {{ entry.end }}
                }
              </div>
              <div class="tl-main">
                <div class="co">{{ entry.company }}</div>
                <p class="role">{{ entry.role }}</p>
              </div>
              <div class="tl-tags">
                <div class="tl-icon" [class]="entry.iconModifier" aria-hidden="true">
                  <app-industry-emblem [industry]="entry.industry" />
                </div>
                @for (chip of entry.chips; track chip.label) {
                  <span class="chip" [class.solid]="chip.solid">{{ chip.label }}</span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  protected readonly entries: TimelineEntry[] = [
    {
      start: 'Jan 2026',
      end: 'Present',
      present: true,
      company: 'XM',
      role: "Software Engineer — Java services for internal reporting systems in the Foreign Exchange (ForEx) market.",
      industry: 'bank',
      iconModifier: 'tl-icon--bank',
      chips: [{ label: 'ForEx', solid: true }],
    },
    {
      start: 'Feb 2024',
      end: 'Dec 2025',
      company: 'T-Digital',
      role: "Engineer Lead — e-commerce application development for Deutsche Telekom using Java; analysing business requirements and leading the scrum team.",
      industry: 'telecom',
      iconModifier: 'tl-icon--tele',
      chips: [{ label: 'E-commerce' }, { label: 'Deutsche Telekom' }],
    },
    {
      start: 'Apr 2021',
      end: 'Jan 2024',
      company: 'Hellas Direct',
      role: "Senior Software Engineer — web development for a leading Greek insurance company with Java / Angular.",
      industry: 'bank',
      iconModifier: 'tl-icon--bank',
      chips: [{ label: 'Insurance' }],
    },
    {
      start: 'Jul 2018',
      end: 'Apr 2021',
      company: 'Agile Actors',
      role: "Software Engineer — web applications for Camelot Global, a leading lottery advisor and solution provider.",
      industry: 'radar',
      iconModifier: 'tl-icon--radar',
      chips: [{ label: 'Lottery' }, { label: 'Camelot Global' }],
    },
    {
      start: 'Feb 2019',
      end: 'Apr 2021',
      company: 'Learning Actors',
      role: "Java Instructor — taught Java and Spring in the Learning Actors Java Academy.",
      industry: 'molecule',
      iconModifier: 'tl-icon--mol',
      chips: [{ label: 'Education' }],
    },
    {
      start: 'Dec 2017',
      end: 'Jul 2018',
      company: 'XM',
      role: "Software Engineer — Java services for internal reporting systems in the Foreign Exchange (ForEx) market.",
      industry: 'bank',
      iconModifier: 'tl-icon--bank',
      chips: [{ label: 'ForEx' }],
    },
    {
      start: 'Apr 2016',
      end: 'Dec 2017',
      company: 'Agile Actors',
      role: "Software Engineer — design and development of a Greek bank’s ESB using Red Hat technologies (Fuse on JBoss EAP).",
      industry: 'bank',
      iconModifier: 'tl-icon--bank',
      chips: [{ label: 'Banking' }, { label: 'Red Hat' }],
    },
    {
      start: 'Jun 2015',
      end: 'May 2016',
      company: 'Freelancer (IBM contractor)',
      role: "Software Engineer — support on IBM products and web services for IBM projects using Java EE, REST / SOAP.",
      industry: 'molecule',
      iconModifier: 'tl-icon--mol',
      chips: [{ label: 'IBM' }],
    },
    {
      start: 'Dec 2014',
      end: 'Jun 2015',
      company: 'Generation-Y',
      role: "Software Developer — fixing bugs and building features on existing projects with Ruby on Rails, jQuery, AJAX, HTML, CSS.",
      industry: 'telecom',
      iconModifier: 'tl-icon--tele',
      chips: [{ label: 'Web' }],
    },
  ];
}
