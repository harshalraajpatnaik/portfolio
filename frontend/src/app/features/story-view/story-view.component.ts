import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  Output,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PortfolioApiService } from '../../core/services/portfolio-api.service';
import { STORY_CHAPTERS, StoryChapter } from './data/story-chapters.data';
import { ProjectProvenance, STORY_PROJECTS, StoryProjectCaseStudy } from './data/story-projects.data';
import { StoryStageService } from './engine/story-stage.service';
import { StoryAudioService } from './engine/story-audio.service';
import { StoryNavHudComponent } from './components/story-nav-hud.component';
import { ProfileQuickDrawerComponent, ProfileQuickSection } from './components/profile-quick-drawer.component';
import { BreakthroughCaseStudyComponent } from './components/breakthrough-case-study.component';
import { WorkshopDrawerComponent } from './components/workshop-drawer.component';
import { AnimatedChapterVisualComponent } from './components/animated-chapter-visual.component';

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
    AnimatedChapterVisualComponent
  ],
  providers: [StoryStageService],
  templateUrl: './story-view.component.html',
  styleUrls: ['./story-view.component.scss']
})
export class StoryViewComponent implements OnInit, AfterViewInit, OnDestroy {
  @Output() modeChangeRequest = new EventEmitter<'recruiter' | 'pokemon'>();

  @ViewChild('stageCanvas', { static: false }) stageCanvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('stageContainer', { static: false }) stageContainerRef?: ElementRef<HTMLDivElement>;

  chapters: StoryChapter[] = STORY_CHAPTERS;
  projects: StoryProjectCaseStudy[] = STORY_PROJECTS;
  activeChapterIndex = 0;

  motionEnabled = true;
  audioEnabled = false;
  webglActive = true;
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
  private stageResizeObserver?: ResizeObserver;

  constructor(
    private ngZone: NgZone,
    private stage: StoryStageService,
    private audio: StoryAudioService,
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
  }

  ngAfterViewInit(): void {
    this.init3DStage();
    if (this.stageContainerRef && typeof ResizeObserver !== 'undefined') {
      this.stageResizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          this.stage.resize(entry.contentRect.width, entry.contentRect.height);
        }
      });
      this.stageResizeObserver.observe(this.stageContainerRef.nativeElement);
    }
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
    this.stageResizeObserver?.disconnect();
    this.stage.dispose();
    this.audio.dispose();
  }

  private init3DStage(): void {
    if (!this.stageCanvasRef || !this.stageContainerRef) {
      this.webglActive = false;
      return;
    }

    const ok = this.stage.init(
      this.stageCanvasRef.nativeElement,
      this.stageContainerRef.nativeElement,
      this.activeChapterIndex,
      this.motionEnabled,
      (chapterIdx) => this.handleSceneObjectClick(chapterIdx)
    );
    this.webglActive = ok;
  }

  private handleSceneObjectClick(chapterIdx: number): void {
    if (chapterIdx === 1) {
      this.openProfileSection('education');
    } else if (chapterIdx === 2) {
      this.openWorkshop('PRODUCTION');
    } else if (chapterIdx === 3) {
      this.breakthroughOpen = true;
    } else if (chapterIdx === 4) {
      this.openWorkshop('ALL');
    } else if (chapterIdx === 5) {
      this.openWorkshop('ACADEMIC');
    }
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
    if (this.activeChapterIndex === index) return;
    this.activeChapterIndex = index;
    this.stage.setChapter(index, !this.motionEnabled);
    this.audio.playChapterChime();
  }

  selectChapter(index: number): void {
    if (index < 0 || index >= this.chapters.length) return;
    this.activeChapterIndex = index;
    this.stage.setChapter(index, !this.motionEnabled);
    this.audio.playChapterChime();

    const target = document.getElementById(this.chapters[index].id);
    target?.scrollIntoView({ behavior: this.motionEnabled ? 'smooth' : 'auto', block: 'start' });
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
    this.stage.setBreakthroughFast(fast);
  }

  openWorkshop(filter: 'ALL' | ProjectProvenance = 'ALL'): void {
    this.workshopFilter = filter;
    this.workshopOpen = true;
  }

  onWorkshopProjectChanged(proj: StoryProjectCaseStudy): void {
    this.stage.updateWorkshopLaptopTitle(proj.name, `${proj.provenanceLabel} · ${proj.period}`);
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
    this.stage.setMotionEnabled(this.motionEnabled);
  }

  toggleAudio(): void {
    this.audioEnabled = this.audio.toggle();
  }

  switchToRecruiter(): void {
    this.modeChangeRequest.emit('recruiter');
  }

  switchToPokemon(): void {
    this.modeChangeRequest.emit('pokemon');
  }

  onStageClick(event: MouseEvent): void {
    this.stage.handleCanvasClick(event.clientX, event.clientY);
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (!this.motionEnabled) return;
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.stage.setPointer((event.clientX / w - 0.5) * 2, (event.clientY / h - 0.5) * 2);
  }

  @HostListener('window:resize')
  onResize(): void {
    if (!this.stageContainerRef) return;
    const el = this.stageContainerRef.nativeElement;
    this.stage.resize(el.clientWidth, el.clientHeight);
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
