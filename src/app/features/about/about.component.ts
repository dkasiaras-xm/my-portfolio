import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <section class="section" id="about">
      <div class="shell">
        <div class="section-head">
          <span class="idx">01</span>
          <h2>About</h2>
        </div>
        <div class="about-grid">
          <aside class="about-aside r">
            <div><span class="k">Discipline</span><br />Backend &amp; Full-Stack Engineering</div>
            <br />
            <div>
              <span class="k">Focus</span><br />Java, Spring, microservices, Angular
            </div>
            <br />
            <div><span class="k">Based</span><br />Kastoria, Greece</div>
          </aside>
          <div class="about-statement r">
            Senior Software Engineer with
            <em>over a decade</em> of experience building production systems with
            Java, Spring, and Angular across commerce, insurance, fintech, and lottery domains.
          </div>
        </div>
        <div class="about-foot">
          <div class="stat r"><div class="n">12</div><div class="l">Years shipping</div></div>
          <div class="stat r"><div class="n">05</div><div class="l">Industries</div></div>
          <div class="stat r"><div class="n">∞</div><div class="l">Pull requests reviewed</div></div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {}
