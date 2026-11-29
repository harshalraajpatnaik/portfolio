import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoryChapter } from '../data/story-chapters.data';
import { ProfileQuickSection } from './profile-quick-drawer.component';

@Component({
  selector: 'app-story-nav-hud',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Persistent Story Sub-Navigation Bar (Sits cleanly below shared NavComponent) -->
    <div
      class="fixed top-[54px] sm:top-[60px] left-0 right-0 z-40 px-2 sm:px-6 pointer-events-none"
      role="region"
      aria-label="Story chapter and recruiter navigation">
      <div class="max-w-7xl mx-auto flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 sm:gap-2 pointer-events-auto rounded-xl bg-[#0B0E16] border border-[#F4F2ED]/15 px-2 sm:px-3.5 py-1.5 shadow-xl">

        <!-- Left: Active Chapter Indicator + Quick Section Anchors (Desktop) -->
        <div class="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span class="px-1.5 sm:px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-400 font-mono text-[10px] font-bold whitespace-nowrap flex-shrink-0">
            CH {{ isConnectActive ? '08' : activeChapter.code }}
          </span>
          <span class="text-xs font-medium text-[#F4F2ED] truncate hidden sm:inline">
            {{ isConnectActive ? 'Connect' : activeChapter.navLabel }}
          </span>

          <div class="hidden xl:flex items-center gap-1 ml-2 pl-2 border-l border-[#F4F2ED]/10">
            <button
              *ngFor="let item of quickLinks"
              type="button"
              (click)="openProfileSection.emit(item.section)"
              class="px-2 py-1 rounded text-[11px] font-mono text-[#B6BCCB] hover:text-amber-400 hover:bg-[#F4F2ED]/5 transition-colors cursor-pointer whitespace-nowrap">
              {{ item.label }}
            </button>
          </div>
        </div>

        <!-- Right: Motion / Audio / Skip / Explore My Profile -->
        <div class="flex items-center gap-1 sm:gap-1.5 flex-shrink-0 ml-auto">
          <button
            type="button"
            (click)="toggleMotion.emit()"
            [attr.aria-pressed]="motionEnabled"
            title="Toggle 3D & motion animations"
            class="px-1.5 sm:px-2 py-1 rounded-md border border-[#F4F2ED]/12 text-[10px] font-mono transition-colors cursor-pointer flex items-center gap-1"
            [ngClass]="motionEnabled ? 'text-[#F4F2ED] bg-[#161B28]' : 'text-[#848B9D] bg-transparent'">
            <svg class="w-3 h-3 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            <span class="hidden sm:inline">{{ motionEnabled ? 'Motion On' : 'Static' }}</span>
          </button>

          <button
            type="button"
            (click)="toggleAudio.emit()"
            [attr.aria-pressed]="audioEnabled"
            title="Toggle ambient architectural audio"
            class="px-1.5 sm:px-2 py-1 rounded-md border border-[#F4F2ED]/12 text-[10px] font-mono transition-colors cursor-pointer flex items-center gap-1"
            [ngClass]="audioEnabled ? 'text-amber-400 border-amber-500/40 bg-amber-500/10' : 'text-[#848B9D] bg-transparent'">
            <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path *ngIf="audioEnabled" d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
            <span class="hidden md:inline">{{ audioEnabled ? 'Sound On' : 'Sound Off' }}</span>
          </button>

          <button
            type="button"
            (click)="skipStory.emit()"
            class="px-1.5 sm:px-2 py-1 rounded-md border border-[#F4F2ED]/12 hover:border-amber-500/40 text-[10px] font-mono text-[#B6BCCB] hover:text-white transition-colors cursor-pointer whitespace-nowrap">
            Skip<span class="hidden sm:inline"> Story</span>
          </button>

          <button
            type="button"
            (click)="exploreProfile.emit()"
            class="px-2 sm:px-3 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-[#090B10] font-mono text-[9.5px] sm:text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap">
            EXPLORE MY PROFILE
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom Chapter Scrubber Rail (Works cleanly at 320px through 1440px) -->
    <div
      class="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-16px)]"
      role="navigation"
      aria-label="Chapter timeline">
      <div class="flex items-center gap-1 p-1 rounded-xl bg-[#0B0E16]/95 border border-[#F4F2ED]/15 shadow-xl overflow-x-auto no-scrollbar">
        <button
          *ngFor="let ch of chapters; let i = index"
          type="button"
          (click)="selectChapter.emit(i)"
          [attr.aria-current]="!isConnectActive && activeIndex === i ? 'step' : null"
          class="px-2 sm:px-2.5 py-1 rounded-lg font-mono text-[10px] transition-all cursor-pointer whitespace-nowrap flex items-center gap-1"
          [ngClass]="!isConnectActive && activeIndex === i
            ? 'bg-amber-500 text-[#090B10] font-bold'
            : 'text-[#B6BCCB] hover:text-white hover:bg-[#F4F2ED]/8'">
          <span>{{ ch.code }}</span>
          <span class="hidden md:inline">· {{ ch.navLabel }}</span>
        </button>
        <button
          type="button"
          (click)="selectConnect.emit()"
          [attr.aria-current]="isConnectActive ? 'step' : null"
          class="px-2 sm:px-2.5 py-1 rounded-lg font-mono text-[10px] transition-all cursor-pointer whitespace-nowrap flex items-center gap-1"
          [ngClass]="isConnectActive
            ? 'bg-amber-500 text-[#090B10] font-bold'
            : 'text-[#B6BCCB] hover:text-white hover:bg-[#F4F2ED]/8'">
          <span>08</span>
          <span class="hidden md:inline">· Connect</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `]
})
export class StoryNavHudComponent {
  @Input({ required: true }) chapters!: StoryChapter[];
  @Input({ required: true }) activeChapter!: StoryChapter;
  @Input() activeIndex = 0;
  @Input() isConnectActive = false;
  @Input() motionEnabled = true;
  @Input() audioEnabled = false;

  @Output() selectChapter = new EventEmitter<number>();
  @Output() selectConnect = new EventEmitter<void>();
  @Output() openProfileSection = new EventEmitter<ProfileQuickSection>();
  @Output() exploreProfile = new EventEmitter<void>();
  @Output() skipStory = new EventEmitter<void>();
  @Output() toggleMotion = new EventEmitter<void>();
  @Output() toggleAudio = new EventEmitter<void>();

  quickLinks: { section: ProfileQuickSection; label: string }[] = [
    { section: 'about', label: 'About' },
    { section: 'experience', label: 'Experience' },
    { section: 'projects', label: 'Projects' },
    { section: 'skills', label: 'Skills' },
    { section: 'education', label: 'Education' },
    { section: 'achievements', label: 'Achievements' },
    { section: 'resume', label: 'Resume' },
    { section: 'contact', label: 'Contact' }
  ];
}
