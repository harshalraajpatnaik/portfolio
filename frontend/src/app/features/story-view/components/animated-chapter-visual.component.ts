import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoryChapter } from '../data/story-chapters.data';

/**
 * Calibrated Multi-Layer Animated Chapter Film Stage.
 * Renders each chapter's character-consistent artwork with:
 * - Context-aware camera cadence (walking dolly tracking vs focused workstation steadyshot)
 * - Pixel-calibrated SVG/CSS live animations mapped directly onto screens, bridges, racks, and sunlight rays
 * - Interactive 3D pointer tilt & state toggles (Ch 03 speed comparison, Ch 04 interactive laptop portal)
 * - Progressive optional <video> slot if external Google Flow / Veo clips are provided later
 */
@Component({
  selector: 'app-animated-chapter-visual',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="cinema-frame relative rounded-2xl overflow-hidden border border-[#F4F2ED]/18 bg-[#0D1018] shadow-[0_24px_70px_rgba(0,0,0,0.65)] group"
      [class.motion-paused]="!motionEnabled"
      [class.gait-walk]="isWalkingScene"
      [class.gait-work]="!isWalkingScene"
      (mousemove)="onPointerMove($event)"
      (mouseleave)="resetTilt()"
      [style.transform]="frameTransform">

      <!-- 16:9 Living Scene Stage -->
      <div class="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#111520]">

        <!-- Instant High-Res Static Poster Layer (Always present underneath + used when motion is off) -->
        <img
          [src]="chapter.fallbackImage"
          [alt]="chapter.title"
          loading="eager"
          class="cinema-art w-full h-full object-cover select-none">

        <!-- Real MP4 Cinema Loop for Mobile/Tablet cards -->
        <video
          *ngIf="motionEnabled && chapter.videoUrl && shouldLoadAnimation"
          [src]="chapter.videoUrl"
          [muted]="!(audioEnabled && isActiveChapter)"
          autoplay
          loop
          playsinline
          preload="metadata"
          (loadeddata)="flowLoaded = true"
          class="absolute inset-0 w-full h-full object-cover select-none transition-opacity duration-500"
          [class.opacity-100]="flowLoaded"
          [class.opacity-0]="!flowLoaded">
        </video>

        <!-- ── CH 00: Emerging Dawn Sunbeams & Forward Dust Motes ─────────────── -->
        <ng-container *ngIf="chapter.index === 0">
          <div class="ray-beam ray-ch00 absolute inset-0 pointer-events-none" aria-hidden="true"></div>
          <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 160 90" aria-hidden="true">
            <circle cx="80" cy="48" r="1.1" fill="#FDE68A" class="mote mote-1"/>
            <circle cx="72" cy="54" r="0.9" fill="#F59E0B" class="mote mote-2"/>
            <circle cx="88" cy="42" r="1.0" fill="#FEF3C7" class="mote mote-3"/>
          </svg>
        </ng-container>

        <!-- ── CH 01: SRM Campus Palm Breeze Shadow & Atrium Sunlight Glint ──── -->
        <ng-container *ngIf="chapter.index === 1">
          <div class="sun-shimmer-ch01 absolute inset-0 pointer-events-none" aria-hidden="true"></div>
          <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 160 90" aria-hidden="true">
            <rect x="92" y="34" width="38" height="22" fill="url(#atriumGlint)" opacity="0.35" class="atrium-flare"/>
            <defs>
              <linearGradient id="atriumGlint" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0"/>
                <stop offset="50%" stop-color="#FEF3C7" stop-opacity="0.65"/>
                <stop offset="100%" stop-color="#FEF3C7" stop-opacity="0"/>
              </linearGradient>
            </defs>
          </svg>
        </ng-container>

        <!-- ── CH 02: Cloud Datacenter Live Gateway Screen & Rack Telemetry ──── -->
        <ng-container *ngIf="chapter.index === 2">
          <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 160 90" aria-hidden="true">
            <!-- Calibrated over center-left angled monitor (x ~ 56..77, y ~ 30..48) -->
            <g opacity="0.88">
              <line x1="59" y1="36" x2="73" y2="37.5" stroke="#38BDF8" stroke-width="0.9" stroke-dasharray="3 2" class="packet-stream-fast"/>
              <line x1="59" y1="40" x2="73" y2="41.5" stroke="#F59E0B" stroke-width="0.9" stroke-dasharray="4 2" class="packet-stream-fast"/>
              <line x1="59" y1="44" x2="73" y2="45.2" stroke="#10B981" stroke-width="0.9" stroke-dasharray="2.5 2" class="packet-stream-fast"/>
            </g>
            <!-- Floor conduit right-side packet flow -->
            <line x1="122" y1="90" x2="152" y2="66" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="3 4" class="packet-stream-fast" opacity="0.85"/>
            <!-- Subtle server rack activity dots on glass bay right -->
            <circle cx="127" cy="40" r="0.85" fill="#10B981" class="rack-blink-1"/>
            <circle cx="132" cy="42" r="0.85" fill="#38BDF8" class="rack-blink-2"/>
            <circle cx="138" cy="41" r="0.85" fill="#F59E0B" class="rack-blink-1"/>
          </svg>
        </ng-container>

        <!-- ── CH 03: Live Dual-Monitor Bottleneck vs Speedup Packets ────────── -->
        <ng-container *ngIf="chapter.index === 3">
          <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 160 90" aria-hidden="true">
            <!-- Left congested monitor stream (calibrated to left monitor screen x ~ 11..54, y ~ 39..62) -->
            <line x1="14" y1="50" x2="53" y2="50"
                  stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3 3"
                  [attr.class]="breakthroughFast ? 'packet-stream-fast opacity-90' : 'packet-stream-slow opacity-95'"/>
            <!-- Right optimized monitor live light stream (calibrated to right monitor screen x ~ 60..92, y ~ 41..62) -->
            <line x1="60" y1="51" x2="90" y2="51"
                  stroke="#34D399" stroke-width="1.8" stroke-dasharray="5 3"
                  [attr.class]="breakthroughFast ? 'packet-stream-fast' : 'packet-stream-slow opacity-55'"/>
          </svg>

          <!-- Interactive Speed Comparison Pill -->
          <div class="absolute bottom-11 sm:bottom-12 left-3 right-3 p-2 rounded-xl bg-[#090B10]/90 border border-[#F4F2ED]/15 flex items-center justify-between gap-2.5">
            <div class="min-w-0">
              <div class="text-[10px] font-mono uppercase font-bold truncate"
                   [ngClass]="breakthroughFast ? 'text-emerald-400' : 'text-red-400'">
                {{ breakthroughFast ? 'OPTIMIZED (~80s · -92.59%)' : 'BASELINE QUEUE (~18 MIN)' }}
              </div>
              <div class="h-1.5 w-full max-w-[180px] rounded-full bg-[#1F2937] overflow-hidden mt-1">
                <div class="h-full rounded-full transition-all duration-500"
                     [ngClass]="breakthroughFast ? 'w-full bg-emerald-400' : 'w-1/3 bg-red-400'">
                </div>
              </div>
            </div>
            <button
              type="button"
              (click)="toggleBreakthrough.emit(); $event.stopPropagation()"
              class="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-colors cursor-pointer flex-shrink-0"
              [ngClass]="breakthroughFast ? 'bg-emerald-500 text-[#090B10]' : 'bg-amber-500 text-[#090B10]'">
              {{ breakthroughFast ? 'Show ~18m' : 'Run Fix (~80s)' }}
            </button>
          </div>
        </ng-container>

        <!-- ── CH 04: Centered Workshop Laptop Live Animated System Flow ───── -->
        <ng-container *ngIf="chapter.index === 4">
          <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 160 90" aria-hidden="true">
            <!-- Calibrated directly onto the centered silver laptop screen (x ~ 62..97, y ~ 53..76) -->
            <line x1="80" y1="59" x2="80" y2="71" stroke="#F59E0B" stroke-width="0.9" stroke-dasharray="2 1.5" class="packet-stream-fast"/>
            <line x1="68" y1="65" x2="92" y2="65" stroke="#10B981" stroke-width="0.9" stroke-dasharray="2 1.5" class="packet-stream-fast"/>
            <circle cx="80" cy="65" r="1.4" fill="#F59E0B" class="node-pulse"/>
            <circle cx="80" cy="58.5" r="1.1" fill="#38BDF8" class="rack-blink-1"/>
            <circle cx="80" cy="71.5" r="1.1" fill="#10B981" class="rack-blink-2"/>
          </svg>
          <div class="lamp-glow-ch04 absolute pointer-events-none" aria-hidden="true"></div>

          <div class="absolute bottom-11 sm:bottom-12 left-3 right-3 flex items-center justify-between gap-2 p-2 rounded-xl bg-[#090B10]/90 border border-amber-500/35">
            <span class="text-[10.5px] font-mono text-[#F4F2ED] truncate">
              <span class="text-amber-400 font-bold">LAPTOP PORTFOLIO:</span> Inspect Production &amp; Independent Builds
            </span>
            <button
              type="button"
              (click)="openPrimaryAction.emit(); $event.stopPropagation()"
              class="px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-[#090B10] font-mono text-[10px] font-bold transition-colors cursor-pointer flex-shrink-0">
              Open Laptop ↗
            </button>
          </div>
        </ng-container>

        <!-- ── CH 05: IIM Kozhikode Kerala Valley Mist & Laterite Sun Flare ──── -->
        <ng-container *ngIf="chapter.index === 5">
          <div class="mist-drift-ch05 absolute inset-0 pointer-events-none" aria-hidden="true"></div>
        </ng-container>

        <!-- ── CH 06: Skybridge Flow Connecting Engineering -> Product -> Business -->
        <ng-container *ngIf="chapter.index === 6">
          <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 160 90" aria-hidden="true">
            <!-- Bridge rail pulse span calibrated along y ~ 39 (x ~ 22 to x ~ 138) -->
            <line x1="22" y1="39.2" x2="138" y2="39.2" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="4 5" class="packet-stream-fast" opacity="0.9"/>
            <circle cx="26" cy="39.2" r="1.3" fill="#38BDF8" class="node-pulse"/>
            <circle cx="80" cy="39.2" r="1.4" fill="#F59E0B" class="node-pulse"/>
            <circle cx="134" cy="39.2" r="1.3" fill="#10B981" class="node-pulse"/>
          </svg>
        </ng-container>

        <!-- ── CH 07: Dawn Horizon Lift ──────────────────────────────────────── -->
        <ng-container *ngIf="chapter.index === 7">
          <div class="dawn-lift-ch07 absolute inset-0 pointer-events-none" aria-hidden="true"></div>
        </ng-container>

        <!-- Subtle Vignette & Contrast Gradient for Caption Legibility -->
        <div
          class="absolute inset-0 bg-gradient-to-t from-[#090B10]/95 via-transparent to-[#090B10]/30 pointer-events-none"
          aria-hidden="true">
        </div>

        <!-- Top Scene Stamp -->
        <div class="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#090B10]/80 border border-[#F4F2ED]/15 text-[10px] font-mono text-[#F4F2ED]">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400" [class.animate-pulse]="motionEnabled"></span>
            <span>CHAPTER {{ chapter.code }} · {{ chapter.navLabel | uppercase }}</span>
          </div>
          <span class="hidden sm:inline-flex px-2 py-0.5 rounded bg-[#090B10]/80 border border-amber-500/30 text-[10px] font-mono text-amber-400">
            Click to Explore →
          </span>
        </div>

        <!-- Bottom Curiosity Hook Caption -->
        <div class="absolute bottom-2.5 left-3 right-3 pointer-events-none">
          <p class="text-[11px] sm:text-xs font-medium text-[#F4F2ED] leading-snug drop-shadow">
            {{ chapter.curiosityHook || chapter.coreLine }}
          </p>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      perspective: 1100px;
    }

    .cinema-frame {
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease;
      transform-style: preserve-3d;
      will-change: transform;
    }

    .cinema-frame:hover {
      border-color: rgba(245, 158, 11, 0.5);
    }

    /* Walking chapters get natural forward dolly + gentle stride sway cadence */
    .gait-walk .cinema-art {
      transform-origin: center 55%;
      animation: walkTrackDolly 12s ease-in-out infinite alternate;
      will-change: transform;
    }

    /* Workstation chapters get calm weighted breathing & inspect focus */
    .gait-work .cinema-art {
      transform-origin: center center;
      animation: studioFocusBreathe 14s ease-in-out infinite alternate;
      will-change: transform;
    }

    .motion-paused .cinema-art,
    .motion-paused .packet-stream-fast,
    .motion-paused .packet-stream-slow,
    .motion-paused .mote,
    .motion-paused .node-pulse,
    .motion-paused .rack-blink-1,
    .motion-paused .rack-blink-2,
    .motion-paused .ray-ch00,
    .motion-paused .mist-drift-ch05,
    .motion-paused .dawn-lift-ch07 {
      animation: none !important;
    }

    .motion-paused .cinema-art {
      transform: scale(1.01) !important;
    }

    .packet-stream-fast { animation: dashMove 1.1s linear infinite; }
    .packet-stream-slow { animation: dashMove 4.5s linear infinite; }

    .mote-1 { animation: moteFloat 5s ease-in-out infinite alternate; }
    .mote-2 { animation: moteFloat 7s ease-in-out 1s infinite alternate; }
    .mote-3 { animation: moteFloat 6s ease-in-out 0.5s infinite alternate; }

    .rack-blink-1 { animation: blinkLed 1.6s ease-in-out infinite alternate; }
    .rack-blink-2 { animation: blinkLed 2.1s ease-in-out 0.7s infinite alternate; }
    .node-pulse { animation: pulseRing 1.4s ease-in-out infinite alternate; }

    .ray-ch00 {
      background: linear-gradient(125deg, rgba(245,158,11,0.16) 10%, transparent 52%);
      animation: driftOpacity 6s ease-in-out infinite alternate;
    }

    .sun-shimmer-ch01 {
      background: radial-gradient(circle at 20% 25%, rgba(254,243,199,0.14), transparent 55%);
      animation: driftOpacity 7s ease-in-out infinite alternate;
    }

    .lamp-glow-ch04 {
      left: 14%;
      top: 28%;
      width: 24%;
      height: 28%;
      border-radius: 9999px;
      background: radial-gradient(circle, rgba(245,158,11,0.18), transparent 70%);
      animation: driftOpacity 5s ease-in-out infinite alternate;
    }

    .mist-drift-ch05 {
      background: linear-gradient(90deg, transparent, rgba(254,243,199,0.12) 45%, transparent 80%);
      animation: mistGlide 9s ease-in-out infinite alternate;
    }

    .dawn-lift-ch07 {
      background: radial-gradient(circle at 82% 45%, rgba(251,191,36,0.18), transparent 58%);
      animation: driftOpacity 6s ease-in-out infinite alternate;
    }

    @keyframes walkTrackDolly {
      0% { transform: scale(1.01) translate3d(0%, 0px, 0); }
      25% { transform: scale(1.035) translate3d(-0.4%, -1.5px, 0); }
      50% { transform: scale(1.06) translate3d(0.3%, 0px, 0); }
      75% { transform: scale(1.08) translate3d(0.7%, -1.5px, 0); }
      100% { transform: scale(1.10) translate3d(0%, 0px, 0); }
    }

    @keyframes studioFocusBreathe {
      0% { transform: scale(1.01) translate3d(0%, 0%, 0); }
      50% { transform: scale(1.04) translate3d(-0.6%, -0.5%, 0); }
      100% { transform: scale(1.06) translate3d(0.5%, 0%, 0); }
    }

    @keyframes dashMove { to { stroke-dashoffset: -18; } }
    @keyframes moteFloat { from { transform: translateY(0px); opacity: 0.45; } to { transform: translateY(-4px); opacity: 0.95; } }
    @keyframes blinkLed { from { opacity: 0.35; } to { opacity: 1; } }
    @keyframes pulseRing { from { opacity: 0.5; r: 1.1; } to { opacity: 1; r: 1.7; } }
    @keyframes driftOpacity { from { opacity: 0.35; } to { opacity: 0.85; } }
    @keyframes mistGlide { from { transform: translateX(-12%); opacity: 0.3; } to { transform: translateX(12%); opacity: 0.7; } }

    @media (prefers-reduced-motion: reduce) {
      * { animation: none !important; }
      .cinema-frame, .cinema-art { transform: none !important; }
    }
  `]
})
export class AnimatedChapterVisualComponent implements OnChanges {
  @Input({ required: true }) chapter!: StoryChapter;
  @Input() motionEnabled = true;
  @Input() breakthroughFast = false;
  @Input() shouldLoadAnimation = true;
  @Input() isActiveChapter = false;
  @Input() audioEnabled = false;

  @Output() openPrimaryAction = new EventEmitter<void>();
  @Output() toggleBreakthrough = new EventEmitter<void>();

  flowLoaded = false;
  private rotX = 0;
  private rotY = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['chapter'] && !changes['chapter'].firstChange) {
      this.flowLoaded = false;
    }
  }

  get isWalkingScene(): boolean {
    return [0, 1, 5, 6].includes(this.chapter.index);
  }

  get frameTransform(): string {
    if (!this.motionEnabled) return 'none';
    return `rotateX(${this.rotX.toFixed(2)}deg) rotateY(${this.rotY.toFixed(2)}deg)`;
  }

  onPointerMove(event: MouseEvent): void {
    if (!this.motionEnabled) return;
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    this.rotY = normX * 6.5;
    this.rotX = -normY * 5.5;
  }

  resetTilt(): void {
    this.rotX = 0;
    this.rotY = 0;
  }
}
