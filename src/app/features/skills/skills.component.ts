import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MarqueeDirective } from '../../shared/marquee.directive';
import { RevealDirective } from '../../shared/reveal.directive';

interface SkillRow {
  category: string;
  /** Items as HTML-safe parts; each is wrapped in <b> and brightens on hover. */
  items: string[];
  level: string;
}

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MarqueeDirective, RevealDirective],
  template: `
    <section class="section" id="skills">
      <div class="shell">
        <div class="section-head">
          <span class="idx">02</span>
          <h2>Stack &amp; Craft</h2>
        </div>
        <div class="skill-rows">
          @for (row of rows; track row.category) {
            <div class="skill-row r">
              <div class="cat">{{ row.category }}</div>
              <div class="items">
                @for (item of row.items; track item; let last = $last) {
                  <b>{{ item }}</b>@if (!last) {<span>, </span>}
                }
              </div>
              <div class="lvl">{{ row.level }}</div>
            </div>
          }
        </div>
        <div class="tech-strip">
          <div class="mq__track" [appMarquee]="-1" [speed]="0.4">
            @for (tech of techStrip; track $index) {
              <span>{{ tech }}</span>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  protected readonly rows: SkillRow[] = [
    { category: 'Backend', items: ['Java', 'Spring', 'Kotlin', 'Groovy', 'Scala'], level: 'Core' },
    { category: 'Integration', items: ['Apache Camel', 'REST / SOAP', 'JBoss Fuse'], level: 'Signature' },
    { category: 'Frontend', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'], level: 'Daily' },
    { category: 'Data', items: ['Relational Databases', 'MongoDB'], level: 'Daily' },
    { category: 'DevOps', items: ['Docker', 'Kubernetes'], level: 'Working' },
  ];

  // Single set; MarqueeDirective duplicates it for a seamless loop.
  protected readonly techStrip: string[] = [
    'Java',
    'Spring',
    'Kotlin',
    'Groovy',
    'Scala',
    'Apache Camel',
    'Angular',
    'TypeScript',
    'JavaScript',
    'MongoDB',
    'Docker',
    'Kubernetes',
  ];
}
