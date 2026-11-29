import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { STORY_PROJECTS, StoryProjectCaseStudy } from '../data/story-projects.data';

export type ProfileQuickSection =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'education'
  | 'achievements'
  | 'resume'
  | 'contact';

@Component({
  selector: 'app-profile-quick-drawer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="open"
      class="fixed inset-0 z-50 flex items-center justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-profile-heading"
      (click)="onBackdropClick($event)">

      <aside
        class="relative w-full max-w-2xl h-full bg-[#0D1018] border-l border-[#F4F2ED]/15 flex flex-col shadow-2xl text-[#F4F2ED] overflow-hidden"
        (click)="$event.stopPropagation()">

        <!-- Top Bar -->
        <header class="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#F4F2ED]/10 bg-[#111520]">
          <div class="min-w-0">
            <div class="text-[10px] font-mono tracking-widest uppercase text-amber-400">
              RECRUITER FAST-ACCESS DOSSIER
            </div>
            <h2 id="quick-profile-heading" class="text-base sm:text-lg font-bold truncate text-[#F4F2ED]">
              Harshal Raaj Patnaik · Profile &amp; Evidence
            </h2>
          </div>

          <div class="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              (click)="openFullRecruiterMode.emit()"
              class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#090B10] font-mono text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap">
              Full Dossier ↗
            </button>
            <button
              type="button"
              (click)="close.emit()"
              aria-label="Close profile drawer"
              class="w-8 h-8 rounded-lg border border-[#F4F2ED]/15 hover:border-amber-400/60 text-[#F4F2ED]/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </header>

        <!-- 8 Required Recruiter Section Tabs -->
        <nav class="px-4 py-2.5 border-b border-[#F4F2ED]/10 bg-[#0B0E16] flex flex-wrap gap-1.5" aria-label="Profile sections">
          <button
            *ngFor="let tab of sectionTabs"
            type="button"
            (click)="activeSection = tab.id"
            class="px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer border"
            [ngClass]="activeSection === tab.id
              ? 'bg-amber-500 text-[#090B10] border-amber-500 font-bold'
              : 'bg-transparent text-[#B6BCCB] border-[#F4F2ED]/10 hover:border-amber-500/40 hover:text-white'">
            {{ tab.label }}
          </button>
        </nav>

        <!-- Scrollable Content Area -->
        <div class="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-sm leading-relaxed">

          <!-- 1. ABOUT -->
          <section *ngIf="activeSection === 'about'" class="space-y-4">
            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-2">
              <div class="text-xs font-mono text-amber-400 uppercase tracking-wider">Positioning</div>
              <p class="text-base font-semibold text-[#F4F2ED]">
                "From understanding how technology works to understanding how technology creates business value."
              </p>
              <p class="text-xs sm:text-sm text-[#B6BCCB]">
                Software Engineer with 5+ years of cloud software engineering experience across frontend, backend, and private cloud infrastructure at Tata Communications &amp; subsidiary Novamesh Ltd., currently pursuing an Executive MBA (EPGP) at IIM Kozhikode.
              </p>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10">
                <div class="text-lg font-bold text-amber-400 font-mono">5+ Years</div>
                <div class="text-xs text-[#B6BCCB]">Cloud &amp; Full-Stack Engineering</div>
              </div>
              <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10">
                <div class="text-lg font-bold text-emerald-400 font-mono">~92.59%</div>
                <div class="text-xs text-[#B6BCCB]">Scheduler Latency Cut (~18m → ~80s)</div>
              </div>
              <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10">
                <div class="text-lg font-bold text-[#F4F2ED] font-mono">3× Awards</div>
                <div class="text-xs text-[#B6BCCB]">Extra Mile Commitment Awards</div>
              </div>
              <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10">
                <div class="text-lg font-bold text-sky-400 font-mono">IIMK EPGP</div>
                <div class="text-xs text-[#B6BCCB]">Apr 2025 – Exp. Sep 2027</div>
              </div>
            </div>
          </section>

          <!-- 2. EXPERIENCE -->
          <section *ngIf="activeSection === 'experience'" class="space-y-4">
            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-2.5">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="font-bold text-base text-[#F4F2ED]">Novamesh Ltd. <span class="text-xs font-normal text-[#848B9D]">(Tata Communications Subsidiary)</span></h3>
                <span class="text-xs font-mono text-amber-400">Apr 2024 – Present</span>
              </div>
              <div class="text-xs font-mono text-sky-400">Senior Software Engineer · Chennai, India</div>
              <ul class="space-y-1.5 text-xs sm:text-sm text-[#B6BCCB] list-disc pl-4">
                <li>Reduced capacity scheduler response time from ~18 minutes to ~80 seconds (~92.59% reduction).</li>
                <li>Owned autoscale UI and backend workflows supporting hundreds of virtual machines.</li>
                <li>Implemented VPN workflows supporting a new KVM hypervisor environment.</li>
                <li>Engineered API gateway management capabilities across Kong, Tyk, and Apache APISIX.</li>
              </ul>
            </div>

            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-2.5">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="font-bold text-base text-[#F4F2ED]">Tata Communications Ltd.</h3>
                <span class="text-xs font-mono text-amber-400">Jul 2021 – Mar 2024</span>
              </div>
              <div class="text-xs font-mono text-sky-400">Software Development Engineer · Chennai, India</div>
              <ul class="space-y-1.5 text-xs sm:text-sm text-[#B6BCCB] list-disc pl-4">
                <li>Built cloud object storage onboarding and maintenance capabilities.</li>
                <li>Delivered full-stack cloud infrastructure features spanning Angular, TypeScript, Java, Spring Boot, and Python.</li>
                <li>Contributed technical reporting, operational improvements, and earned 3× Extra Mile Commitment Awards.</li>
              </ul>
            </div>
          </section>

          <!-- 3. PROJECTS -->
          <section *ngIf="activeSection === 'projects'" class="space-y-3">
            <div *ngFor="let proj of projects" class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">{{ proj.provenanceLabel }}</span>
                <span class="text-[11px] font-mono text-[#848B9D]">{{ proj.period }}</span>
              </div>
              <h3 class="font-bold text-sm sm:text-base text-[#F4F2ED]">{{ proj.name }}</h3>
              <p class="text-xs text-[#B6BCCB]">{{ proj.tagline }}</p>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span class="text-[11px] font-mono text-[#848B9D]">{{ proj.techStack.slice(0, 4).join(' · ') }}</span>
                <a *ngIf="proj.githubUrl" [href]="proj.githubUrl" target="_blank" rel="noopener noreferrer"
                   class="text-xs font-mono text-amber-400 hover:underline">GitHub ↗</a>
              </div>
            </div>
          </section>

          <!-- 4. SKILLS -->
          <section *ngIf="activeSection === 'skills'" class="space-y-4">
            <div *ngFor="let group of skillGroups" class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-2">
              <div class="text-xs font-mono text-amber-400 font-bold uppercase">{{ group.label }}</div>
              <div class="flex flex-wrap gap-1.5">
                <span *ngFor="let item of group.items"
                      class="px-2.5 py-1 rounded-md bg-[#090B10] border border-[#F4F2ED]/10 text-xs font-mono text-[#F4F2ED]/90">
                  {{ item }}
                </span>
              </div>
            </div>
          </section>

          <!-- 5. EDUCATION -->
          <section *ngIf="activeSection === 'education'" class="space-y-4">
            <div class="p-4 rounded-xl bg-[#111520] border border-amber-500/30 space-y-1.5">
              <div class="flex justify-between text-xs font-mono text-amber-400">
                <span>INDIAN INSTITUTE OF MANAGEMENT KOZHIKODE</span>
                <span>Apr 2025 – Exp. Sep 2027*</span>
              </div>
              <h3 class="font-bold text-base text-[#F4F2ED]">Executive MBA / EPGP in General Management</h3>
              <p class="text-xs text-[#B6BCCB]">
                Coursework spanning Product Management, Business Strategy, Operations, Finance, Organizational Behavior, Digital Transformation, and Entrepreneurship. Academic capstone: SthiraX.
              </p>
              <p class="text-[11px] text-[#848B9D] font-mono">*Expected completion September 2027 subject to latest academic status confirmation.</p>
            </div>

            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1.5">
              <div class="flex justify-between text-xs font-mono text-sky-400">
                <span>SRM UNIVERSITY · CHENNAI</span>
                <span>2017 – 2021</span>
              </div>
              <h3 class="font-bold text-base text-[#F4F2ED]">B.Tech in Computer Science and Engineering</h3>
              <p class="text-xs text-[#B6BCCB]">CGPA: 8.76 / 87.6% · Core systems, algorithms, operating systems, databases, and computer networks.</p>
            </div>
          </section>

          <!-- 6. ACHIEVEMENTS -->
          <section *ngIf="activeSection === 'achievements'" class="space-y-3">
            <div class="p-4 rounded-xl bg-[#111520] border border-emerald-500/30 space-y-1">
              <div class="text-xs font-mono text-emerald-400 font-bold">CAPACITY SCHEDULER BREAKTHROUGH</div>
              <div class="text-lg font-bold text-[#F4F2ED]">~18 minutes → ~80 seconds (~92.59% reduction)</div>
              <p class="text-xs text-[#B6BCCB]">Investigated production bottlenecks and delivered verified latency improvement.</p>
            </div>
            <div class="p-4 rounded-xl bg-[#111520] border border-amber-500/30 space-y-1">
              <div class="text-xs font-mono text-amber-400 font-bold">RECOGNITION</div>
              <div class="text-base font-bold text-[#F4F2ED]">3× Extra Mile Commitment Awards</div>
              <p class="text-xs text-[#B6BCCB]">Awarded at Tata Communications for operational reliability and engineering delivery.</p>
            </div>
            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1">
              <div class="text-xs font-mono text-sky-400 font-bold">NATIONAL ENGINEERING CHALLENGE</div>
              <div class="text-base font-bold text-[#F4F2ED]">Flipkart Grid 2.0 — Top 150 Nationwide (20,000+ Teams)</div>
            </div>
          </section>

          <!-- 7. RESUME -->
          <section *ngIf="activeSection === 'resume'" class="space-y-4">
            <div class="p-5 rounded-xl bg-[#111520] border border-[#F4F2ED]/15 space-y-4">
              <h3 class="font-bold text-base text-[#F4F2ED]">Official 1-Page ATS Resume</h3>
              <p class="text-xs sm:text-sm text-[#B6BCCB]">
                Download the latest compiled vector PDF or inspect the underlying LaTeX source file directly.
              </p>
              <div class="flex flex-wrap gap-3">
                <a href="assets/Harshal_Raaj_Patnaik_Resume.pdf" download="Harshal_Raaj_Patnaik_Resume.pdf" target="_blank" rel="noopener noreferrer"
                   class="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#090B10] font-mono text-xs font-bold transition-colors">
                  Download Resume (PDF) ↓
                </a>
                <a href="assets/Harshal_Raaj_Patnaik_Resume.tex" download="Harshal_Raaj_Patnaik_Resume.tex" target="_blank" rel="noopener noreferrer"
                   class="px-4 py-2.5 rounded-lg border border-[#F4F2ED]/20 hover:border-amber-400 text-[#F4F2ED] font-mono text-xs transition-colors">
                  Download LaTeX (.tex) ↓
                </a>
              </div>
            </div>
          </section>

          <!-- 8. CONTACT -->
          <section *ngIf="activeSection === 'contact'" class="space-y-4">
            <div class="p-5 rounded-xl bg-[#111520] border border-[#F4F2ED]/15 space-y-3">
              <h3 class="font-bold text-base text-[#F4F2ED]">Direct Contact Channels</h3>
              <div class="space-y-2 text-xs font-mono">
                <a href="mailto:harshalraajpatnaik@outlook.com" class="block p-3 rounded-lg bg-[#090B10] border border-[#F4F2ED]/10 hover:border-amber-400 text-[#F4F2ED]">
                  Email: harshalraajpatnaik&#64;outlook.com ↗
                </a>
                <a href="https://linkedin.com/in/harshalraajpatnaik/" target="_blank" rel="noopener noreferrer"
                   class="block p-3 rounded-lg bg-[#090B10] border border-[#F4F2ED]/10 hover:border-amber-400 text-[#F4F2ED]">
                  LinkedIn: linkedin.com/in/harshalraajpatnaik ↗
                </a>
                <a href="https://github.com/harshalraajpatnaik" target="_blank" rel="noopener noreferrer"
                   class="block p-3 rounded-lg bg-[#090B10] border border-[#F4F2ED]/10 hover:border-amber-400 text-[#F4F2ED]">
                  GitHub: github.com/harshalraajpatnaik ↗
                </a>
              </div>
            </div>
          </section>

        </div>
      </aside>
    </div>
  `
})
export class ProfileQuickDrawerComponent {
  @Input() open = false;
  @Input() activeSection: ProfileQuickSection = 'about';
  @Output() close = new EventEmitter<void>();
  @Output() openFullRecruiterMode = new EventEmitter<void>();

  projects: StoryProjectCaseStudy[] = STORY_PROJECTS;

  sectionTabs: { id: ProfileQuickSection; label: string }[] = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' }
  ];

  skillGroups = [
    { label: 'Frontend', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
    { label: 'Backend & Ecosystem', items: ['Java', 'Spring Boot', 'Python', 'RabbitMQ', 'MySQL', 'Hibernate / JPA', 'HikariCP', 'Resilience4j'] },
    { label: 'Cloud, Infrastructure & Gateways', items: ['Private Cloud', 'Virtual Machines', 'KVM Hypervisor', 'Autoscaling', 'VPN', 'Cloud Object Storage', 'Kong', 'Tyk', 'Apache APISIX'] },
    { label: 'Business & Management (IIM Kozhikode)', items: ['Product Management', 'Business Strategy', 'Operations', 'Finance', 'Organizational Behavior', 'Digital Transformation', 'Entrepreneurship'] }
  ];

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) {
      this.close.emit();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
