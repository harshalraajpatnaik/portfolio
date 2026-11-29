import {
  AfterViewInit,
  Component,
  EventEmitter,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  Output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PortfolioApiService } from '../../core/services/portfolio-api.service';
import { STORY_CHAPTERS, StoryChapter } from './data/story-chapters.data';
import { ProjectProvenance, STORY_PROJECTS, StoryProjectCaseStudy } from './data/story-projects.data';
import { StoryNavHudComponent } from './components/story-nav-hud.component';
import { ProfileQuickDrawerComponent, ProfileQuickSection } from './components/profile-quick-drawer.component';
import { BreakthroughCaseStudyComponent } from './components/breakthrough-case-study.component';
import { WorkshopDrawerComponent } from './components/workshop-drawer.component';
import { AnimatedChapterVisualComponent } from './components/animated-chapter-visual.component';
import { CinemaVideoStageComponent } from './components/cinema-video-stage.component';

@Component({
  selector: 'app-story-view',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    StoryNavHudComponent,
    ProfileQuickDrawerComponent,
    BreakthroughCaseStudyComponent,
    WorkshopDrawerComponent,
    AnimatedChapterVisualComponent,
    CinemaVideoStageComponent
  ],
  templateUrl: './story-view.component.html',
  styleUrls: ['./story-view.component.scss']
})
export class StoryViewComponent implements OnInit, AfterViewInit, OnDestroy {
  @Output() modeChangeRequest = new EventEmitter<'recruiter' | 'pokemon'>();

  chapters: StoryChapter[] = STORY_CHAPTERS;
  projects: StoryProjectCaseStudy[] = STORY_PROJECTS;
  activeChapterIndex = 0;
  connectActive = false;

  motionEnabled = true;
  audioEnabled = false;
  manualPaused = false;
  videoPlaying = true;
  videoProgress = 0;
  isMobileLayout = false;
  breakthroughFast = false;

  // Modals / Drawers
  profileDrawerOpen = false;
  profileDrawerSection: ProfileQuickSection = 'about';
  breakthroughOpen = false;
  workshopOpen = false;
  workshopFilter: 'ALL' | ProjectProvenance = 'ALL';

  // MBA lenses in Ch 05
  mbaDomains = [
    { name: 'Product Management', focus: 'Framing user & buyer value before committing engineering cycles.' },
    { name: 'Business Strategy', focus: 'Asset-light network effects & regulatory moat analysis (SthiraX).' },
    { name: 'Operations', focus: 'Throughput constraints, bottleneck elimination, and fulfillment reliability.' },
    { name: 'Finance', focus: 'Gross margin, unit economics, payback thresholds, and FinOps discipline.' },
    { name: 'Organizational Behavior', focus: 'Cross-functional alignment across engineering, product, and leadership.' },
    { name: 'Digital Transformation', focus: 'Modernizing legacy workflows without halting live enterprise systems.' },
    { name: 'Entrepreneurship', focus: 'Translating compliance shifts and technical leverage into viable ventures.' }
  ];
  selectedMbaIndex = 0;

  // Contact form
  contactName = '';
  contactEmail = '';
  contactMessage = '';
  contactState: 'idle' | 'loading' | 'success' | 'error' = 'idle';

  private scrollTriggers: ScrollTrigger[] = [];
  private fallbackObserver?: IntersectionObserver;

  constructor(
    private ngZone: NgZone,
    private api: PortfolioApiService
  ) {}

  get activeChapter(): StoryChapter {
    return this.chapters[this.activeChapterIndex] || this.chapters[0];
  }

  ngOnInit(): void {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const savedMotion = localStorage.getItem('hrp_story_motion');
    this.motionEnabled = savedMotion !== null ? savedMotion === 'true' : !prefersReduced;
    this.updateViewportMode();
  }

  ngAfterViewInit(): void {
    // Defer ScrollTrigger setup one macrotask so initial scroll offsets never trigger NG0100
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      this.initScrollChoreography();
    }, 0);
  }

  ngOnDestroy(): void {
    this.scrollTriggers.forEach((st) => st.kill());
    this.scrollTriggers = [];
    this.fallbackObserver?.disconnect();
  }

  private initScrollChoreography(): void {
    if (typeof window === 'undefined') return;

    this.ngZone.runOutsideAngular(() => {
      try {
        gsap.registerPlugin(ScrollTrigger);
        this.chapters.forEach((ch, idx) => {
          const el = document.getElementById(ch.id);
          if (!el) return;
          const st = ScrollTrigger.create({
            trigger: el,
            start: 'top 52%',
            end: 'bottom 48%',
            onEnter: () => this.ngZone.run(() => this.onChapterEntered(idx)),
            onEnterBack: () => this.ngZone.run(() => this.onChapterEntered(idx))
          });
          this.scrollTriggers.push(st);
        });

        const connectEl = document.getElementById('story-connect');
        if (connectEl) {
          const connectTrigger = ScrollTrigger.create({
            trigger: connectEl,
            start: 'top 58%',
            end: 'bottom bottom',
            onEnter: () => this.ngZone.run(() => {
              this.activeChapterIndex = 7;
              this.connectActive = true;
            }),
            onEnterBack: () => this.ngZone.run(() => {
              this.activeChapterIndex = 7;
              this.connectActive = true;
            }),
            onLeaveBack: () => this.ngZone.run(() => {
              this.connectActive = false;
            })
          });
          this.scrollTriggers.push(connectTrigger);
        }
      } catch {
        this.setupFallbackObserver();
      }
    });
  }

  private setupFallbackObserver(): void {
    const sections = this.chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => !!el);

    this.fallbackObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = this.chapters.findIndex((c) => c.id === entry.target.id);
            if (idx >= 0) {
              this.ngZone.run(() => this.onChapterEntered(idx));
            }
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((s) => this.fallbackObserver?.observe(s));
  }

  private onChapterEntered(index: number): void {
    this.connectActive = false;
    if (this.activeChapterIndex === index) return;
    this.activeChapterIndex = index;
    this.videoProgress = 0;
  }

  selectChapter(index: number): void {
    if (index < 0 || index >= this.chapters.length) return;
    this.connectActive = false;
    this.activeChapterIndex = index;
    this.videoProgress = 0;

    const target = document.getElementById(this.chapters[index].id);
    target?.scrollIntoView({ behavior: this.motionEnabled ? 'smooth' : 'auto', block: 'start' });
  }

  scrollToConnect(): void {
    this.activeChapterIndex = 7;
    this.connectActive = true;
    document.getElementById('story-connect')?.scrollIntoView({
      behavior: this.motionEnabled ? 'smooth' : 'auto',
      block: 'start'
    });
  }

  handleChapterAction(chapter: StoryChapter): void {
    switch (chapter.actionType) {
      case 'open-education':
        this.openProfileSection('education');
        break;
      case 'open-infra':
        this.openWorkshop('PRODUCTION');
        break;
      case 'open-breakthrough':
        this.breakthroughOpen = true;
        break;
      case 'open-workshop':
        this.openWorkshop('ALL');
        break;
      case 'open-mba':
        this.openWorkshop('ACADEMIC');
        break;
      case 'open-profile':
        this.openProfileSection('about');
        break;
      case 'open-contact':
        document.getElementById('story-connect')?.scrollIntoView({
          behavior: this.motionEnabled ? 'smooth' : 'auto'
        });
        break;
    }
  }

  onBreakthroughToggle(fast: boolean): void {
    this.breakthroughFast = fast;
  }

  openWorkshop(filter: 'ALL' | ProjectProvenance = 'ALL'): void {
    this.workshopFilter = filter;
    this.workshopOpen = true;
  }

  onWorkshopProjectChanged(_proj: StoryProjectCaseStudy): void {
    // Kept for inline template quick-chip binding compatibility
  }

  openProfileSection(section: ProfileQuickSection): void {
    this.profileDrawerSection = section;
    this.profileDrawerOpen = true;
  }

  skipStory(): void {
    this.openProfileSection('about');
  }

  toggleMotion(): void {
    this.motionEnabled = !this.motionEnabled;
    localStorage.setItem('hrp_story_motion', String(this.motionEnabled));
    if (this.motionEnabled && this.manualPaused) {
      this.manualPaused = false;
    }
  }

  toggleAudio(): void {
    this.audioEnabled = !this.audioEnabled;
  }

  toggleVideoPlay(): void {
    this.manualPaused = !this.manualPaused;
  }

  switchToRecruiter(): void {
    this.modeChangeRequest.emit('recruiter');
  }

  switchToPokemon(): void {
    this.modeChangeRequest.emit('pokemon');
  }

  onStageClick(): void {
    this.handleChapterAction(this.activeChapter);
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateViewportMode();
  }

  private updateViewportMode(): void {
    if (typeof window !== 'undefined') {
      this.isMobileLayout = window.innerWidth < 1024;
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyboardNav(event: KeyboardEvent): void {
    if (this.profileDrawerOpen || this.breakthroughOpen || this.workshopOpen) return;
    const tag = (event.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (event.key >= '1' && event.key <= '8') {
      this.selectChapter(Number(event.key) - 1);
    }
  }

  downloadResume(): void {
    const a = document.createElement('a');
    a.href = 'assets/Harshal_Raaj_Patnaik_Resume.pdf';
    a.download = 'Harshal_Raaj_Patnaik_Resume.pdf';
    a.click();
  }

  submitContact(): void {
    if (!this.contactName || !this.contactEmail || !this.contactMessage) return;
    this.contactState = 'loading';
    this.api
      .submitContact({
        name: this.contactName,
        email: this.contactEmail,
        message: this.contactMessage
      })
      .subscribe({
        next: () => {
          this.contactState = 'success';
        },
        error: () => {
          this.contactState = 'error';
        }
      });
  }

  resetContact(): void {
    this.contactState = 'idle';
    this.contactName = '';
    this.contactEmail = '';
    this.contactMessage = '';
  }
}
