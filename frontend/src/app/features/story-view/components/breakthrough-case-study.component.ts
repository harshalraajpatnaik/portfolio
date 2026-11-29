import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-breakthrough-case-study',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="breakthrough-dialog-title"
      (click)="onBackdropClick($event)">

      <div
        class="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1018] border border-[#F4F2ED]/15 shadow-2xl p-5 sm:p-8 space-y-6 text-[#F4F2ED]"
        (click)="$event.stopPropagation()">

        <!-- Header -->
        <header class="flex items-start justify-between gap-4 pb-4 border-b border-[#F4F2ED]/10">
          <div>
            <div class="text-[11px] font-mono uppercase tracking-wider text-amber-400">
              CHAPTER 03 · VERIFIED TECHNICAL CASE STUDY
            </div>
            <h2 id="breakthrough-dialog-title" class="text-xl sm:text-2xl font-bold mt-1">
              Capacity Scheduler Breakthrough &amp; Production Cloud Engineering
            </h2>
          </div>
          <button
            type="button"
            (click)="close.emit()"
            aria-label="Close case study"
            class="w-8 h-8 rounded-lg border border-[#F4F2ED]/15 hover:border-amber-400 flex items-center justify-center cursor-pointer flex-shrink-0">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </header>

        <!-- Interactive Visual Sequence: ~18 Minutes -> ~80 Seconds -->
        <section class="p-5 rounded-xl bg-[#111520] border border-[#F4F2ED]/12 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="text-xs font-mono text-amber-400 font-bold">CAPACITY SCHEDULER PIPELINE COMPARISON</div>
              <p class="text-xs text-[#B6BCCB] mt-0.5">
                Toggle between baseline bottleneck (~18 min) and optimized execution (~80 sec · ~92.59% reduction).
              </p>
            </div>
            <button
              type="button"
              (click)="toggleState()"
              class="px-4 py-2 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer"
              [ngClass]="optimized ? 'bg-emerald-500 text-[#090B10]' : 'bg-amber-500 text-[#090B10]'">
              {{ optimized ? 'Showing Optimized (~80s) · View Baseline' : 'Apply Investigation Fix (~80s)' }}
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-4 rounded-xl bg-[#090B10] border border-[#F4F2ED]/10">
              <div class="text-[11px] font-mono text-[#848B9D]">BASELINE RESPONSE</div>
              <div class="text-2xl font-bold font-mono mt-1" [ngClass]="optimized ? 'text-[#848B9D] line-through' : 'text-red-400'">
                ~18 minutes
              </div>
              <div class="text-[11px] text-[#B6BCCB] mt-1">Initial scheduling turnaround</div>
            </div>
            <div class="p-4 rounded-xl bg-[#090B10] border border-[#F4F2ED]/10">
              <div class="text-[11px] font-mono text-[#848B9D]">IMPROVED RESPONSE</div>
              <div class="text-2xl font-bold font-mono mt-1" [ngClass]="optimized ? 'text-emerald-400' : 'text-[#848B9D]'">
                ~80 seconds
              </div>
              <div class="text-[11px] text-[#B6BCCB] mt-1">Measured after bottleneck fix</div>
            </div>
            <div class="p-4 rounded-xl bg-[#090B10] border border-emerald-500/30">
              <div class="text-[11px] font-mono text-emerald-400">NET REDUCTION</div>
              <div class="text-2xl font-bold font-mono text-emerald-400 mt-1">~92.59%</div>
              <div class="text-[11px] text-[#B6BCCB] mt-1">Response-time reduction</div>
            </div>
          </div>

          <!-- 5-Step Narrative Flow from Brief -->
          <ol class="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
            <li *ngFor="let step of sequenceSteps; let idx = index"
                class="p-3 rounded-lg border transition-colors"
                [ngClass]="optimized && idx >= 3
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-[#F4F2ED]'
                  : !optimized && idx === 1
                    ? 'bg-red-500/10 border-red-500/40 text-[#F4F2ED]'
                    : 'bg-[#090B10] border-[#F4F2ED]/10 text-[#B6BCCB]'">
              <div class="font-mono text-[10px] text-amber-400 font-bold">0{{ idx + 1 }}</div>
              <div class="font-semibold mt-0.5 text-[#F4F2ED]">{{ step.title }}</div>
              <div class="text-[11px] mt-1 leading-snug">{{ step.detail }}</div>
            </li>
          </ol>
        </section>

        <!-- Additional Verified Production Contributions -->
        <section class="space-y-3">
          <h3 class="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
            Other Verified Cloud &amp; Infrastructure Contributions
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1.5">
              <div class="font-bold text-[#F4F2ED]">Autoscale UI &amp; Backend</div>
              <p class="text-xs text-[#B6BCCB]">Built self-service autoscaling interfaces and backend orchestration supporting hundreds of virtual machines across private cloud infrastructure.</p>
            </div>
            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1.5">
              <div class="font-bold text-[#F4F2ED]">VPN on New KVM Hypervisor</div>
              <p class="text-xs text-[#B6BCCB]">Implemented VPN provisioning and connectivity workflows supporting a newly introduced KVM hypervisor platform.</p>
            </div>
            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1.5">
              <div class="font-bold text-[#F4F2ED]">API Gateway Management</div>
              <p class="text-xs text-[#B6BCCB]">Developed API gateway management capabilities spanning Kong, Tyk, and Apache APISIX routing ecosystems.</p>
            </div>
            <div class="p-4 rounded-xl bg-[#111520] border border-[#F4F2ED]/10 space-y-1.5">
              <div class="font-bold text-[#F4F2ED]">Cloud Object Storage &amp; Reporting</div>
              <p class="text-xs text-[#B6BCCB]">Handled cloud object storage onboarding, ongoing maintenance, technical reporting, and operational reliability improvements (3× Extra Mile Awards).</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  `
})
export class BreakthroughCaseStudyComponent {
  @Input() open = false;
  @Input() optimized = false;
  @Output() optimizedChange = new EventEmitter<boolean>();
  @Output() close = new EventEmitter<void>();

  sequenceSteps = [
    { title: 'Request Enters', detail: 'Scheduling request submitted to control plane.' },
    { title: 'Extended Delay', detail: 'System stalls ~18 minutes before completion.' },
    { title: 'Investigation', detail: 'Bottlenecks traced across scheduler execution.' },
    { title: 'Improvements Shipped', detail: 'Targeted scheduler execution improvements applied.' },
    { title: 'Verified Speedup', detail: 'Cycle completes in ~80 seconds (~92.59% cut).' }
  ];

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) {
      this.close.emit();
    }
  }

  toggleState(): void {
    this.optimized = !this.optimized;
    this.optimizedChange.emit(this.optimized);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
