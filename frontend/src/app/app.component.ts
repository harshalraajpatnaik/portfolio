import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioApiService } from './core/services/portfolio-api.service';
import { PokemonAudioService } from './core/services/pokemon-audio.service';
import { ProfileResponse, ProjectCard, TelemetrySnapshot } from './core/models/api.models';
import { NavComponent, PortfolioMode } from './shared/components/nav/nav.component';
import { PokemonPlayerComponent } from './shared/components/pokemon-player/pokemon-player.component';
import { PokeballIntroComponent } from './shared/components/pokeball-intro/pokeball-intro.component';
import { UiModePortalComponent } from './shared/components/ui-mode-portal/ui-mode-portal.component';
import { RecruiterLoaderComponent } from './shared/components/recruiter-loader/recruiter-loader.component';
import { RecruiterViewComponent } from './features/recruiter-view/recruiter-view.component';
import { StoryLoaderComponent } from './shared/components/story-loader/story-loader.component';
import { StoryViewComponent } from './features/story-view/story-view.component';
import { HeroComponent } from './features/hero/hero.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { SthiraxComponent } from './features/sthirax/sthirax.component';
import { TrainersComponent } from './features/trainers/trainers.component';
import { TelemetryComponent } from './features/telemetry/telemetry.component';
import { SkillsComponent } from './features/skills/skills.component';
import { ResumeComponent } from './features/resume/resume.component';
import { ContactComponent } from './features/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavComponent,
    UiModePortalComponent,
    PokemonPlayerComponent,
    PokeballIntroComponent,
    RecruiterLoaderComponent,
    RecruiterViewComponent,
    StoryLoaderComponent,
    StoryViewComponent,
    HeroComponent,
    ProjectsComponent,
    SthiraxComponent,
    TrainersComponent,
    TelemetryComponent,
    SkillsComponent,
    ResumeComponent,
    ContactComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  currentMode: PortfolioMode = 'pokemon';
  portalShown = false;
  pokeballIntroShown = true;
  recruiterLoaderShown = true;
  storyLoaderShown = false;

  profile: ProfileResponse | null = null;
  projects: ProjectCard[] = [];
  telemetry: TelemetrySnapshot | null = null;
  isLoading = true;

  constructor(
    public api: PortfolioApiService,
    private audio: PokemonAudioService
  ) {}

  ngOnInit(): void {
    const savedMode = localStorage.getItem('hrp_portfolio_ui_mode') as PortfolioMode | null;
    if (savedMode === 'pokemon' || savedMode === 'recruiter' || savedMode === 'story') {
      this.currentMode = savedMode;
    }
    this.audio.isRecruiterMode = true; // Keep BGM silent until user selects Pokédex Pro on portal

    const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Always present the UI Interface Selection Portal on home screen landing
    this.portalShown = false;
    this.pokeballIntroShown = true;
    this.recruiterLoaderShown = true;
    this.storyLoaderShown = true;

    if (reducedMotion) {
      this.pokeballIntroShown = true;
      this.recruiterLoaderShown = true;
      this.storyLoaderShown = true;
    }

    this.api.getProfile().subscribe({
      next: (p) => {
        this.profile = p;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });

    this.api.getProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
      },
      error: () => {}
    });

    this.api.getTelemetry().subscribe({
      next: (t) => {
        this.telemetry = t;
      },
      error: () => {}
    });
  }

  onPortalModeSelected(mode: PortfolioMode): void {
    this.currentMode = mode;
    localStorage.setItem('hrp_portfolio_ui_mode', mode);
    this.portalShown = true;
    this.audio.setMode(mode);

    if (mode === 'pokemon') {
      this.pokeballIntroShown = false;
      this.recruiterLoaderShown = true;
      this.storyLoaderShown = true;
    } else if (mode === 'recruiter') {
      this.recruiterLoaderShown = false;
      this.pokeballIntroShown = true;
      this.storyLoaderShown = true;
    } else {
      this.storyLoaderShown = false;
      this.pokeballIntroShown = true;
      this.recruiterLoaderShown = true;
    }
  }

  onModeChanged(newMode: PortfolioMode): void {
    this.currentMode = newMode;
    localStorage.setItem('hrp_portfolio_ui_mode', newMode);
    this.audio.setMode(newMode);
  }

  onReturnToHome(): void {
    this.portalShown = false;
    this.audio.setMode('recruiter');
  }

  onPokeballIntroCompleted(): void {
    this.pokeballIntroShown = true;
  }

  onRecruiterLoaderCompleted(): void {
    this.recruiterLoaderShown = true;
  }

  onStoryLoaderCompleted(): void {
    this.storyLoaderShown = true;
  }

  onStoryExploreProfile(): void {
    this.storyLoaderShown = true;
    this.onModeChanged('recruiter');
  }

  openSwaggerModal(): void {
    this.api.openApiModal();
  }
}
