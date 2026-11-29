import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoryChapter } from '../data/story-chapters.data';

/**
 * Dual-Buffer Cross-Fade MP4 Cinema Stage (Fixed Background Layer).
 *
 * Replaces procedural Three.js primitives with smooth, film-grade transitions across
 * ch00.mp4 – ch07.mp4:
 * - Two ping-pong <video> buffers pre-buffer incoming chapters before dissolving opacity
 * - Right-biased feathered mask (`lg:left-[28%]`) centers the character in the open right
 *   viewport while smoothly dissolving into the obsidian backdrop behind left editorial cards
 * - Hardware-accelerated opacity + micro-push transform transitions (~780ms)
 * - Smooth requestAnimationFrame audio volume cross-fade synced with Sound HUD toggle
 * - Autoplay-policy safe: falls back to muted playback if browser blocks unmuted start
 */
@Component({
  selector: 'app-cinema-video-stage',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      id="story-bg-stage"
      (click)="stageClicked.emit($event)"
      class="cinema-stage fixed inset-0 z-0 overflow-hidden bg-[#090B10] cursor-pointer select-none">

      <!-- Feathered Right-Stage Container: Keeps Character Unobstructed on Desktop >=1024px -->
      <div class="cinema-viewport absolute inset-y-0 right-0 left-0 lg:left-[28%]">

        <!-- Instant Illustrated Poster Backdrop (Never shows black flash while video buffers) -->
        <img
          [src]="activeChapter.fallbackImage"
          [alt]="activeChapter.title"
          class="poster-layer w-full h-full object-cover object-center transition-opacity duration-700"
          [class.opacity-45]="!motionEnabled || manualPaused || !activeSlotReady"
          [class.opacity-25]="motionEnabled && !manualPaused && activeSlotReady">

        <!-- Video Buffer Slot A -->
        <video
          #videoA
          [attr.src]="srcA"
          [muted]="!audioEnabled"
          playsinline
          loop
          preload="auto"
          [style.objectPosition]="slotAObjectPos"
          (canplay)="onSlotReady('A')"
          (loadeddata)="onSlotReady('A')"
          (timeupdate)="onTimeUpdate('A')"
          class="video-layer absolute inset-0 w-full h-full object-cover"
          [class.is-active]="activeSlot === 'A' && slotAReady && motionEnabled">
        </video>

        <!-- Video Buffer Slot B -->
        <video
          #videoB
          [attr.src]="srcB"
          [muted]="!audioEnabled"
          playsinline
          loop
          preload="auto"
          [style.objectPosition]="slotBObjectPos"
          (canplay)="onSlotReady('B')"
          (loadeddata)="onSlotReady('B')"
          (timeupdate)="onTimeUpdate('B')"
          class="video-layer absolute inset-0 w-full h-full object-cover"
          [class.is-active]="activeSlot === 'B' && slotBReady && motionEnabled">
        </video>

        <!-- Subtle Top/Bottom Cinematic Feathering into Navigation & Scrubber -->
        <div
          class="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#090B10]/70 via-transparent to-[#090B10]/82"
          aria-hidden="true">
        </div>
      </div>

      <!-- Subtle Radial Film Warmth Accent -->
      <div
        class="hidden lg:block absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_74%_42%,rgba(245,158,11,0.08),transparent_52%)]"
        aria-hidden="true">
      </div>
    </div>
  `,
  styles: [`
    /* Smooth mask dissolving left video edge seamlessly into #090B10 canvas */
    @media (min-width: 1024px) {
      .cinema-viewport {
        -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.55) 14%, #000 30%, #000 100%);
        mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.55) 14%, #000 30%, #000 100%);
      }
    }

    .video-layer {
      opacity: 0;
      transform: scale(1.035);
      transition:
        opacity 780ms cubic-bezier(0.22, 1, 0.36, 1),
        transform 1150ms cubic-bezier(0.22, 1, 0.36, 1);
      will-change: opacity, transform;
      pointer-events: none;
    }

    .video-layer.is-active {
      opacity: 1;
      transform: scale(1);
    }

    @media (prefers-reduced-motion: reduce) {
      .video-layer {
        transition: opacity 150ms linear !important;
        transform: none !important;
      }
    }
  `]
})
export class CinemaVideoStageComponent implements OnInit, AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) chapters!: StoryChapter[];
  @Input() activeIndex = 0;
  @Input() motionEnabled = true;
  @Input() audioEnabled = false;
  @Input() manualPaused = false;
  @Input() duckAudio = false;

  @Output() stageClicked = new EventEmitter<MouseEvent>();
  @Output() progressChange = new EventEmitter<number>();
  @Output() playingChange = new EventEmitter<boolean>();
  @Output() audioAutoplayBlocked = new EventEmitter<void>();

  @ViewChild('videoA', { static: false }) videoARef?: ElementRef<HTMLVideoElement>;
  @ViewChild('videoB', { static: false }) videoBRef?: ElementRef<HTMLVideoElement>;

  srcA = '';
  srcB = '';
  slotAObjectPos = '48% center';
  slotBObjectPos = '48% center';
  activeSlot: 'A' | 'B' = 'A';
  slotAReady = false;
  slotBReady = false;

  private initialized = false;
  private transitionSeq = 0;
  private waitTimer?: ReturnType<typeof setTimeout>;
  private pauseTimer?: ReturnType<typeof setTimeout>;
  private volumeRaf?: number;
  private pendingSlot?: 'A' | 'B';

  get activeChapter(): StoryChapter {
    return this.chapters?.[this.activeIndex] || this.chapters?.[0];
  }

  get activeSlotReady(): boolean {
    return this.activeSlot === 'A' ? this.slotAReady : this.slotBReady;
  }

  ngOnInit(): void {
    // Bind initial src before first check so NG0100 never fires
    this.srcA = this.resolveVideoSrc(this.activeIndex);
    this.slotAObjectPos = this.resolveObjectPosition(this.activeIndex);
    this.activeSlot = 'A';
  }

  ngAfterViewInit(): void {
    this.initialized = true;
    setTimeout(() => {
      const el = this.getVideoEl('A');
      if (!el) return;
      el.muted = !this.audioEnabled;
      el.volume = this.targetVolume();
      if (this.motionEnabled && !this.manualPaused) {
        void this.safePlay(el);
      }
    }, 0);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.initialized) return;

    if (changes['activeIndex'] && !changes['activeIndex'].firstChange) {
      this.transitionToChapter(this.activeIndex);
    }

    if (changes['audioEnabled'] || changes['duckAudio']) {
      this.syncActiveAudioState();
    }

    if (changes['motionEnabled'] || changes['manualPaused']) {
      this.syncPlaybackState();
    }
  }

  ngOnDestroy(): void {
    if (this.waitTimer) clearTimeout(this.waitTimer);
    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    if (this.volumeRaf) cancelAnimationFrame(this.volumeRaf);
    this.videoARef?.nativeElement.pause();
    this.videoBRef?.nativeElement.pause();
  }

  onSlotReady(slot: 'A' | 'B'): void {
    if (slot === 'A') this.slotAReady = true;
    else this.slotBReady = true;

    if (this.pendingSlot === slot) {
      this.completeCrossfade(slot, this.transitionSeq);
    }
  }

  onTimeUpdate(slot: 'A' | 'B'): void {
    if (slot !== this.activeSlot) return;
    const el = this.getVideoEl(slot);
    if (!el || !el.duration || Number.isNaN(el.duration)) return;
    const pct = Math.min(100, Math.max(0, (el.currentTime / el.duration) * 100));
    this.progressChange.emit(pct);
  }

  private resolveVideoSrc(index: number): string {
    const ch = this.chapters?.[index];
    return ch?.videoUrl || `assets/videos/story/ch${String(index).padStart(2, '0')}.mp4`;
  }

  private resolveObjectPosition(index: number): string {
    // Shift Ch 01 focal crop right so left-walking student stands clear of left narrative column
    if (index === 1) return '18% center';
    return '48% center';
  }

  private getVideoEl(slot: 'A' | 'B'): HTMLVideoElement | undefined {
    return slot === 'A' ? this.videoARef?.nativeElement : this.videoBRef?.nativeElement;
  }

  private transitionToChapter(index: number): void {
    const nextSrc = this.resolveVideoSrc(index);
    const currentSrc = this.activeSlot === 'A' ? this.srcA : this.srcB;
    if (nextSrc === currentSrc) return;

    this.transitionSeq += 1;
    const seq = this.transitionSeq;

    if (this.waitTimer) clearTimeout(this.waitTimer);
    if (this.pauseTimer) clearTimeout(this.pauseTimer);

    const incoming: 'A' | 'B' = this.activeSlot === 'A' ? 'B' : 'A';
    this.pendingSlot = incoming;

    if (incoming === 'A') {
      this.slotAReady = false;
      this.srcA = nextSrc;
      this.slotAObjectPos = this.resolveObjectPosition(index);
    } else {
      this.slotBReady = false;
      this.srcB = nextSrc;
      this.slotBObjectPos = this.resolveObjectPosition(index);
    }

    setTimeout(() => {
      if (seq !== this.transitionSeq) return;
      const el = this.getVideoEl(incoming);
      if (!el) return;

      el.currentTime = 0;
      el.muted = !this.audioEnabled;
      el.volume = 0;

      if (this.motionEnabled && !this.manualPaused) {
        void this.safePlay(el);
      }

      // Safety fallback in case browser already buffered or delays canplay slightly
      this.waitTimer = setTimeout(() => {
        if (seq === this.transitionSeq && this.pendingSlot === incoming) {
          if (incoming === 'A') this.slotAReady = true;
          else this.slotBReady = true;
          this.completeCrossfade(incoming, seq);
        }
      }, 280);
    }, 0);
  }

  private completeCrossfade(incoming: 'A' | 'B', seq: number): void {
    if (seq !== this.transitionSeq) return;
    this.pendingSlot = undefined;
    if (this.waitTimer) clearTimeout(this.waitTimer);

    const outgoing: 'A' | 'B' = incoming === 'A' ? 'B' : 'A';
    const inEl = this.getVideoEl(incoming);
    const outEl = this.getVideoEl(outgoing);

    this.activeSlot = incoming;
    this.progressChange.emit(0);

    if (inEl && this.motionEnabled && !this.manualPaused && inEl.paused) {
      void this.safePlay(inEl);
    }

    this.crossfadeAudio(outEl, inEl);

    // Pause outgoing slot cleanly right after 780ms CSS opacity dissolve finishes
    this.pauseTimer = setTimeout(() => {
      if (outEl && this.activeSlot !== outgoing) {
        outEl.pause();
      }
    }, 820);
  }

  private syncPlaybackState(): void {
    const activeEl = this.getVideoEl(this.activeSlot);
    const otherEl = this.getVideoEl(this.activeSlot === 'A' ? 'B' : 'A');
    if (!activeEl) return;

    if (!this.motionEnabled || this.manualPaused) {
      activeEl.pause();
      otherEl?.pause();
      this.playingChange.emit(false);
    } else {
      activeEl.muted = !this.audioEnabled;
      activeEl.volume = this.targetVolume();
      void this.safePlay(activeEl);
    }
  }

  private syncActiveAudioState(): void {
    const activeEl = this.getVideoEl(this.activeSlot);
    const otherEl = this.getVideoEl(this.activeSlot === 'A' ? 'B' : 'A');
    if (otherEl) {
      otherEl.muted = true;
      otherEl.volume = 0;
    }
    if (!activeEl) return;

    activeEl.muted = !this.audioEnabled;
    const goal = this.targetVolume();
    this.fadeSingleVolume(activeEl, goal);

    if (this.audioEnabled && this.motionEnabled && !this.manualPaused && activeEl.paused) {
      void this.safePlay(activeEl);
    }
  }

  private targetVolume(): number {
    if (!this.audioEnabled) return 0;
    return this.duckAudio ? 0.14 : 0.85;
  }

  private async safePlay(el: HTMLVideoElement): Promise<void> {
    try {
      await el.play();
      this.playingChange.emit(true);
    } catch {
      // Browser blocked unmuted autoplay without gesture: gracefully mute & play
      if (!el.muted) {
        el.muted = true;
        this.audioAutoplayBlocked.emit();
        try {
          await el.play();
          this.playingChange.emit(true);
        } catch {
          this.playingChange.emit(false);
        }
      } else {
        this.playingChange.emit(false);
      }
    }
  }

  private crossfadeAudio(outEl: HTMLVideoElement | undefined, inEl: HTMLVideoElement | undefined): void {
    if (this.volumeRaf) cancelAnimationFrame(this.volumeRaf);
    const start = performance.now();
    const duration = 520;
    const outStartVol = outEl ? outEl.volume : 0;
    const inTargetVol = this.targetVolume();

    if (inEl) {
      inEl.muted = !this.audioEnabled;
    }

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      if (outEl) {
        outEl.volume = Math.max(0, outStartVol * (1 - t));
        if (t >= 1) outEl.muted = true;
      }
      if (inEl && this.audioEnabled) {
        inEl.volume = Math.min(1, inTargetVol * t);
      }
      if (t < 1) {
        this.volumeRaf = requestAnimationFrame(tick);
      }
    };
    this.volumeRaf = requestAnimationFrame(tick);
  }

  private fadeSingleVolume(el: HTMLVideoElement, goal: number): void {
    if (this.volumeRaf) cancelAnimationFrame(this.volumeRaf);
    const start = performance.now();
    const duration = 320;
    const initial = el.volume;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      el.volume = Math.max(0, Math.min(1, initial + (goal - initial) * t));
      if (t < 1) {
        this.volumeRaf = requestAnimationFrame(tick);
      }
    };
    this.volumeRaf = requestAnimationFrame(tick);
  }
}
