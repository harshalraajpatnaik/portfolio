import { Component, AfterViewInit, OnDestroy, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Chapter 00 Opening Film Loader.
 * Starts the cinematic story from frame 1: an emerging pathway illuminates across a dark horizon
 * while a consistent walking protagonist advances forward.
 * Non-blocking: visitors can Skip Intro or jump straight to Recruiter Profile at any millisecond.
 */
@Component({
  selector: 'app-story-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="fixed inset-0 z-50 bg-[#090B10] text-[#F4F2ED] overflow-hidden flex flex-col justify-between p-4 sm:p-8 transition-opacity duration-500"
      [class.opacity-0]="exiting"
      [class.pointer-events-none]="exiting"
      role="dialog"
      aria-modal="true"
      aria-label="Chapter 00 Story Opening">

      <!-- Warm Atmospheric Horizon Glow (Zero neon purple-blue) -->
      <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div class="horizon-sun"></div>
        <div class="horizon-floor"></div>
        <!-- Perspective Architectural Pathway -->
        <svg class="pathway-svg" viewBox="0 0 800 400" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.75"/>
              <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.06"/>
            </linearGradient>
          </defs>
          <!-- Horizon line -->
          <line x1="60" y1="150" x2="740" y2="150" stroke="rgba(244,242,237,0.16)" stroke-width="1"/>
          <!-- Emerging pathway trapezoid -->
          <polygon points="384,150 416,150 560,400 240,400" fill="url(#pathGrad)" class="pathway-beam"/>
          <!-- Stepping architectural stone markers -->
          <line x1="364" y1="190" x2="436" y2="190" stroke="rgba(245,158,11,0.45)" stroke-width="1.5" class="step-line step-1"/>
          <line x1="340" y1="240" x2="460" y2="240" stroke="rgba(245,158,11,0.4)" stroke-width="1.5" class="step-line step-2"/>
          <line x1="308" y1="300" x2="492" y2="300" stroke="rgba(245,158,11,0.35)" stroke-width="1.5" class="step-line step-3"/>
          <line x1="272" y1="362" x2="528" y2="362" stroke="rgba(245,158,11,0.25)" stroke-width="1.5" class="step-line step-4"/>
        </svg>

        <!-- Consistent Stylized Walking Silhouette advancing along horizon path -->
        <div class="walker-silhouette" [class.static-mode]="reducedMotion">
          <svg viewBox="0 0 64 112" class="w-12 h-20 sm:w-14 sm:h-24 text-[#F4F2ED]">
            <!-- Head + swept hair crown -->
            <circle cx="32" cy="18" r="8.5" fill="#181A20" stroke="#F59E0B" stroke-width="1"/>
            <path d="M24 14 Q32 6 41 13 Q39 10 32 10 Q25 11 24 14Z" fill="#F59E0B" opacity="0.6"/>
            <!-- Torso (overshirt silhouette) -->
            <path d="M22 30 Q32 27 42 30 L44 62 L20 62 Z" fill="#2A444D" stroke="rgba(244,242,237,0.35)" stroke-width="1"/>
            <!-- Animated Stride Legs -->
            <line x1="28" y1="62" x2="23" y2="100" stroke="#1E232E" stroke-width="5.5" stroke-linecap="round" class="leg-left"/>
            <line x1="36" y1="62" x2="41" y2="100" stroke="#1E232E" stroke-width="5.5" stroke-linecap="round" class="leg-right"/>
            <!-- Arms -->
            <line x1="22" y1="34" x2="16" y2="58" stroke="#365762" stroke-width="4" stroke-linecap="round" class="arm-left"/>
            <line x1="42" y1="34" x2="48" y2="58" stroke="#365762" stroke-width="4" stroke-linecap="round" class="arm-right"/>
          </svg>
        </div>
      </div>

      <!-- Top Non-Blocking Controls -->
      <header class="relative z-10 flex items-center justify-between gap-3 max-w-6xl w-full mx-auto">
        <div class="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#B6BCCB]">
          <span class="w-2 h-2 rounded-full bg-amber-400"></span>
          <span>CHAPTER 00 · THE BEGINNING</span>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="onExploreProfile()"
            class="px-3 py-1.5 rounded-lg border border-[#F4F2ED]/20 hover:border-amber-400 bg-[#111520]/85 text-[#F4F2ED] font-mono text-[11px] transition-colors cursor-pointer">
            Explore My Profile ↗
          </button>
          <button
            type="button"
            (click)="complete()"
            class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#090B10] font-mono text-[11px] font-bold transition-colors cursor-pointer">
            Skip Intro [ESC]
          </button>
        </div>
      </header>

      <!-- Center Opening Title Reveal -->
      <main class="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 max-w-2xl mx-auto space-y-4 pointer-events-none">
        <p class="font-mono text-xs sm:text-sm tracking-[0.18em] uppercase text-amber-400 opening-line-1">
          Every journey starts with curiosity.
        </p>

        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F2ED] opening-line-2">
          HARSHAL RAAJ PATNAIK
        </h1>

        <p class="text-sm sm:text-base text-[#B6BCCB] leading-relaxed max-w-xl opening-line-3">
          An engineer exploring the intersection of technology, products and business.
        </p>
      </main>

      <!-- Bottom Subtle Timeline Progress -->
      <footer class="relative z-10 max-w-md w-full mx-auto space-y-2 pb-2">
        <div class="flex items-center justify-between text-[10px] font-mono text-[#848B9D]">
          <span>OPENING SEQUENCE</span>
          <span>5+ YEARS CLOUD JOURNEY · IIM KOZHIKODE</span>
        </div>
        <div class="h-0.5 w-full bg-[#F4F2ED]/12 overflow-hidden rounded-full">
          <div class="h-full bg-amber-400 transition-all duration-300 ease-out" [style.width.%]="progress"></div>
        </div>
      </footer>
    </div>
  `,
  styleUrls: ['./story-loader.component.scss']
})
export class StoryLoaderComponent implements AfterViewInit, OnDestroy {
  @Output() completed = new EventEmitter<void>();
  @Output() exploreProfileRequested = new EventEmitter<void>();

  reducedMotion = false;
  exiting = false;
  progress = 8;

  private timers: ReturnType<typeof setTimeout>[] = [];

  ngAfterViewInit(): void {
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (this.reducedMotion) {
      this.progress = 100;
      const t = setTimeout(() => this.complete(), 650);
      this.timers.push(t);
      return;
    }

    this.timers.push(setTimeout(() => (this.progress = 42), 200));
    this.timers.push(setTimeout(() => (this.progress = 78), 1000));
    this.timers.push(setTimeout(() => (this.progress = 100), 1900));
    this.timers.push(setTimeout(() => this.complete(), 2500));
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.complete();
  }

  complete(): void {
    if (this.exiting) return;
    this.clearTimers();
    this.exiting = true;
    setTimeout(() => this.completed.emit(), this.reducedMotion ? 50 : 380);
  }

  onExploreProfile(): void {
    this.clearTimers();
    this.exploreProfileRequested.emit();
  }

  private clearTimers(): void {
    this.timers.forEach((t) => clearTimeout(t));
    this.timers = [];
  }
}
