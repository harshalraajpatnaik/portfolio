import { Component, EventEmitter, HostListener, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectProvenance, STORY_PROJECTS, StoryProjectCaseStudy } from '../data/story-projects.data';

@Component({
  selector: 'app-workshop-drawer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workshop-title"
      (click)="onBackdropClick($event)">

      <div
        class="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0D1018] border border-[#F4F2ED]/15 shadow-2xl text-[#F4F2ED] overflow-hidden"
        (click)="$event.stopPropagation()">

        <!-- Header -->
        <header class="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#F4F2ED]/10 bg-[#111520]">
          <div>
            <div class="text-[10px] font-mono uppercase tracking-widest text-amber-400">
              CHAPTER 04 · BUILDER'S WORKSTATION &amp; CASE STUDIES
            </div>
            <h2 id="workshop-title" class="text-lg sm:text-xl font-bold text-[#F4F2ED]">
              Interactive Engineering &amp; Strategy Portfolio
            </h2>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              (click)="close.emit()"
              aria-label="Close project workshop"
              class="w-8 h-8 rounded-lg border border-[#F4F2ED]/15 hover:border-amber-400 flex items-center justify-center cursor-pointer">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </header>

        <!-- Provenance Filter Bar -->
        <div class="px-5 py-2.5 border-b border-[#F4F2ED]/10 bg-[#0B0E16] flex flex-wrap items-center gap-2">
          <span class="text-[11px] font-mono text-[#848B9D] mr-1">PROVENANCE:</span>
          <button
            *ngFor="let f of filters"
            type="button"
            (click)="setFilter(f.id)"
            class="px-3 py-1 rounded-md text-[11px] font-mono border transition-colors cursor-pointer"
            [ngClass]="activeFilter === f.id
              ? 'bg-amber-500 text-[#090B10] border-amber-500 font-bold'
              : 'bg-transparent text-[#B6BCCB] border-[#F4F2ED]/12 hover:border-amber-400/50'">
            {{ f.label }}
          </button>
        </div>

        <!-- Master-Detail Split Body -->
        <div class="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 min-h-0">

          <!-- Left List (5 cols) -->
          <div class="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#F4F2ED]/10 p-4 space-y-2.5 overflow-y-auto">
            <button
              *ngFor="let proj of filteredProjects"
              type="button"
              (click)="selectProject(proj)"
              class="w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5"
              [ngClass]="selectedProject.id === proj.id
                ? 'bg-[#161B28] border-amber-500 shadow-sm'
                : 'bg-[#111520] border-[#F4F2ED]/10 hover:border-amber-500/40'">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/25">
                  {{ proj.provenanceLabel }}
                </span>
                <span class="text-[10px] font-mono text-[#848B9D]">{{ proj.period }}</span>
              </div>
              <div class="font-bold text-sm text-[#F4F2ED]">{{ proj.name }}</div>
              <div class="text-xs text-[#B6BCCB] line-clamp-2">{{ proj.tagline }}</div>
            </button>
          </div>

          <!-- Right Detail Case Study (7 cols) -->
          <div class="lg:col-span-7 p-5 sm:p-6 space-y-5 overflow-y-auto text-sm leading-relaxed">
            <div class="space-y-2 pb-4 border-b border-[#F4F2ED]/10">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-mono uppercase text-amber-400 font-bold">{{ selectedProject.organization }}</span>
                <a *ngIf="selectedProject.githubUrl" [href]="selectedProject.githubUrl" target="_blank" rel="noopener noreferrer"
                   class="px-3 py-1 rounded-md border border-[#F4F2ED]/20 hover:border-amber-400 text-xs font-mono text-[#F4F2ED]">
                  GitHub Repo ↗
                </a>
              </div>
              <h3 class="text-xl font-bold text-[#F4F2ED]">{{ selectedProject.name }}</h3>
              <p class="text-xs sm:text-sm text-[#B6BCCB]">{{ selectedProject.tagline }}</p>
            </div>

            <!-- Metrics Strip -->
            <div class="grid grid-cols-3 gap-2.5">
              <div *ngFor="let m of selectedProject.metrics" class="p-3 rounded-xl bg-[#111520] border border-[#F4F2ED]/10">
                <div class="text-[10px] font-mono text-[#848B9D] uppercase">{{ m.label }}</div>
                <div class="text-sm font-bold text-amber-400 mt-0.5">{{ m.value }}</div>
              </div>
            </div>

            <!-- Structured Required Case Study Fields -->
            <div class="space-y-3">
              <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1">
                <div class="text-[11px] font-mono text-amber-400 font-bold uppercase">Problem Statement &amp; Context</div>
                <p class="text-xs sm:text-sm text-[#F4F2ED]/90">{{ selectedProject.problemStatement }}</p>
                <p class="text-xs text-[#B6BCCB] pt-1">{{ selectedProject.context }}</p>
              </div>

              <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1">
                <div class="text-[11px] font-mono text-amber-400 font-bold uppercase">Role &amp; Ownership</div>
                <p class="text-xs sm:text-sm font-semibold text-[#F4F2ED]">{{ selectedProject.role }}</p>
                <p class="text-xs text-[#B6BCCB]">{{ selectedProject.ownership }}</p>
              </div>

              <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1.5">
                <div class="text-[11px] font-mono text-amber-400 font-bold uppercase">Architecture &amp; Technical Decisions</div>
                <ul class="space-y-1 text-xs text-[#B6BCCB] list-disc pl-4">
                  <li *ngFor="let item of selectedProject.architecture">{{ item }}</li>
                  <li *ngFor="let dec of selectedProject.technicalDecisions">{{ dec }}</li>
                </ul>
              </div>

              <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1.5">
                <div class="text-[11px] font-mono text-emerald-400 font-bold uppercase">Implementation &amp; Verified Outcomes</div>
                <ul class="space-y-1 text-xs text-[#B6BCCB] list-disc pl-4">
                  <li *ngFor="let imp of selectedProject.implementation">{{ imp }}</li>
                  <li *ngFor="let out of selectedProject.outcomes" class="text-[#F4F2ED]">{{ out }}</li>
                </ul>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1">
                  <div class="text-[11px] font-mono text-[#848B9D] font-bold uppercase">Challenges</div>
                  <p class="text-xs text-[#B6BCCB]">{{ selectedProject.challenges }}</p>
                </div>
                <div class="p-3.5 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1">
                  <div class="text-[11px] font-mono text-[#848B9D] font-bold uppercase">Lessons Learned</div>
                  <p class="text-xs text-[#B6BCCB]">{{ selectedProject.lessonsLearned }}</p>
                </div>
              </div>

              <!-- Tech Stack -->
              <div class="flex flex-wrap gap-1.5 pt-1">
                <span *ngFor="let tech of selectedProject.techStack"
                      class="px-2.5 py-1 rounded-md bg-[#111520] border border-[#F4F2ED]/10 text-[11px] font-mono text-[#F4F2ED]/85">
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  `
})
export class WorkshopDrawerComponent implements OnChanges {
  @Input() open = false;
  @Input() initialFilter: 'ALL' | ProjectProvenance = 'ALL';
  @Output() close = new EventEmitter<void>();
  @Output() projectChanged = new EventEmitter<StoryProjectCaseStudy>();

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['initialFilter'] || changes['open']) && this.open) {
      this.setFilter(this.initialFilter);
    }
  }

  activeFilter: 'ALL' | ProjectProvenance = 'ALL';
  projects: StoryProjectCaseStudy[] = STORY_PROJECTS;
  selectedProject: StoryProjectCaseStudy = STORY_PROJECTS[0];

  filters: { id: 'ALL' | ProjectProvenance; label: string }[] = [
    { id: 'ALL', label: 'All Work' },
    { id: 'PRODUCTION', label: 'Production Systems' },
    { id: 'ACADEMIC', label: 'Academic Capstone (MBA)' },
    { id: 'INDEPENDENT', label: 'Independent Builds' }
  ];

  get filteredProjects(): StoryProjectCaseStudy[] {
    if (this.activeFilter === 'ALL') return this.projects;
    return this.projects.filter((p) => p.provenance === this.activeFilter);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) {
      this.close.emit();
    }
  }

  setFilter(filter: 'ALL' | ProjectProvenance): void {
    this.activeFilter = filter;
    const list = this.filteredProjects;
    if (list.length > 0 && !list.some((p) => p.id === this.selectedProject.id)) {
      this.selectProject(list[0]);
    }
  }

  selectProject(proj: StoryProjectCaseStudy): void {
    this.selectedProject = proj;
    this.projectChanged.emit(proj);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
