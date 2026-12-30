import { BODY_CONFIGS } from './bodies';
import {
  ALL_HOST_SPECIES,
  ECHO_MYSTERY_REVELATION,
  VESSEL_STORIES,
  type StoryBannerEvent,
} from './stories';
import type {
  BodySpecies,
  CameraMode,
  GameScreen,
  GameSettings,
  HostSpecies,
  MissionStage,
  StorySaveState,
  VesselTelemetry,
} from './types';

export interface UIHandlers {
  onNewGame: () => void;
  onContinue: () => void;
  onResume: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
  onPauseClick: () => void;
  onMuteToggle: () => void;
  onJournalToggle: () => void;
  onCameraToggle: () => void;
  onSettingsChange: (settings: GameSettings) => void;
}

const STAGE_INFO: Record<MissionStage, { tag: string; text: string }> = {
  1: { tag: 'Stage I', text: 'Possess the Wild Fox [E], use Scent Vision [F], and slip through the low rocky burrow.' },
  2: { tag: 'Stage II', text: 'Possess the Human Scout [E] in the ruins and activate the Ancient Rune [F] to open the gate.' },
  3: { tag: 'Stage III', text: 'Cross the bridge, possess the Stoneback [E], and smash the Cracked Stone Wall [F].' },
  4: { tag: 'Stage IV', text: 'Enter the Sanctuary of Echoes and awaken the Ancient Altar [F].' },
  5: { tag: 'Awakened', text: 'The First Awakening is complete.' },
};

const COMPASS_POINTS: Array<{ label: string; angle: number; cardinal: boolean }> = [
  { label: 'N', angle: 0, cardinal: true },
  { label: 'NE', angle: Math.PI * 0.25, cardinal: false },
  { label: 'E', angle: Math.PI * 0.5, cardinal: true },
  { label: 'SE', angle: Math.PI * 0.75, cardinal: false },
  { label: 'S', angle: Math.PI, cardinal: true },
  { label: 'SW', angle: -Math.PI * 0.75, cardinal: false },
  { label: 'W', angle: -Math.PI * 0.5, cardinal: true },
  { label: 'NW', angle: -Math.PI * 0.25, cardinal: false },
];

const CONTROLS_BY_VESSEL: Record<BodySpecies, string> = {
  echo: '<span><b>WASD</b> Move</span><span><b>Shift</b> Sprint</span><span><b>Space</b> Float</span><span><b>E</b> Possess</span><span><b>J</b> Journal</span>',
  fox: '<span><b>WASD</b> Move</span><span><b>Shift</b> Sprint</span><span><b>F</b> Scent</span><span><b>V</b> Cam</span><span><b>J</b> Journal</span><span><b>Q</b> Exit</span>',
  human: '<span><b>WASD</b> Move</span><span><b>Shift</b> Sprint</span><span><b>F</b> Rune</span><span><b>V</b> Cam</span><span><b>J</b> Journal</span><span><b>Q</b> Exit</span>',
  stoneback: '<span><b>WASD</b> Move</span><span><b>Shift</b> Charge</span><span><b>F</b> Smash</span><span><b>V</b> Cam</span><span><b>J</b> Journal</span><span><b>Q</b> Exit</span>',
  car: '<span><b>W/S</b> Drive</span><span><b>A/D</b> Steer</span><span><b>F</b> Beams</span><span><b>V</b> Cam</span><span><b>J</b> Journal</span><span><b>Q</b> Exit</span>',
  motorcycle: '<span><b>W/S</b> Throttle</span><span><b>A/D</b> Lean</span><span><b>F</b> Surge</span><span><b>V</b> Cam</span><span><b>J</b> Journal</span><span><b>Q</b> Exit</span>',
  drone: '<span><b>WASD</b> Fly</span><span><b>Space/Ctrl</b> Alt</span><span><b>F</b> Scan</span><span><b>V</b> Cam</span><span><b>J</b> Journal</span><span><b>Q</b> Exit</span>',
  bird: '<span><b>W/S</b> Speed</span><span><b>A/D</b> Bank</span><span><b>Space</b> Flap</span><span><b>V</b> Cam</span><span><b>J</b> Journal</span><span><b>Q</b> Exit</span>',
};

export class GameUI {
  private mainMenu = document.getElementById('main-menu')!;
  private hud = document.getElementById('hud')!;
  private screenAura = document.getElementById('screen-aura')!;
  private syncOverlay = document.getElementById('possession-sync-fx')!;
  private syncRing = document.getElementById('possession-sync-ring')!;
  private droneFppHud = document.getElementById('fpp-drone-hud')!;
  private pauseModal = document.getElementById('pause-modal')!;
  private settingsModal = document.getElementById('settings-modal')!;
  private creditsModal = document.getElementById('credits-modal')!;
  private victoryModal = document.getElementById('victory-modal')!;
  private journalModal = document.getElementById('journal-modal')!;

  private btnContinue = document.getElementById('btn-continue')!;
  private btnHudCam = document.getElementById('btn-hud-cam')!;
  private btnHudMute = document.getElementById('btn-hud-mute')!;
  private journalBadge = document.getElementById('journal-badge')!;
  private hudStageTag = document.getElementById('hud-stage-tag')!;
  private hudObjective = document.getElementById('hud-objective')!;
  private hudStoryObjective = document.getElementById('hud-story-objective')!;
  private compassTrack = document.getElementById('compass-track')!;
  private reticle = document.getElementById('reticle')!;
  private contextPrompt = document.getElementById('context-prompt')!;
  private promptKey = document.getElementById('prompt-key')!;
  private promptText = document.getElementById('prompt-text')!;
  private toastEl = document.getElementById('toast-msg')!;
  private storyBanner = document.getElementById('story-banner')!;
  private storyBannerSpeaker = document.getElementById('story-banner-speaker')!;
  private storyBannerSub = document.getElementById('story-banner-sub')!;
  private storyBannerText = document.getElementById('story-banner-text')!;
  private vesselIcon = document.getElementById('vessel-icon')!;
  private vesselStateTag = document.getElementById('vessel-state-tag')!;
  private vesselName = document.getElementById('vessel-name')!;
  private vesselTelemetry = document.getElementById('vessel-telemetry')!;
  private abilityName = document.getElementById('ability-name')!;
  private abilitySub = document.getElementById('ability-sub')!;
  private abilityCdFill = document.getElementById('ability-cd-fill')!;
  private controlsStrip = document.getElementById('controls-strip')!;
  private statTime = document.getElementById('stat-time')!;
  private statPossessions = document.getElementById('stat-possessions')!;

  // Journal elements
  private journalProgressSub = document.getElementById('journal-progress-sub')!;
  private tabJournalVessels = document.getElementById('tab-journal-vessels')!;
  private tabJournalMystery = document.getElementById('tab-journal-mystery')!;
  private journalViewVessels = document.getElementById('journal-view-vessels')!;
  private journalViewMystery = document.getElementById('journal-view-mystery')!;
  private journalVesselList = document.getElementById('journal-vessel-list')!;
  private journalVesselDetail = document.getElementById('journal-vessel-detail')!;
  private journalMysteryGrid = document.getElementById('journal-mystery-grid')!;
  private journalMysteryRevelation = document.getElementById('journal-mystery-revelation')!;

  // Settings inputs
  private setMaster = document.getElementById('set-master') as HTMLInputElement;
  private setMusic = document.getElementById('set-music') as HTMLInputElement;
  private setSfx = document.getElementById('set-sfx') as HTMLInputElement;
  private setSens = document.getElementById('set-sens') as HTMLInputElement;
  private setInvert = document.getElementById('set-invert') as HTMLInputElement;

  private compassTicks: Array<{ el: HTMLSpanElement; angle: number }> = [];
  private compassMarker: HTMLDivElement;
  private storyCompassMarker: HTMLDivElement;
  private toastTimer = 0;
  private storyBannerTimer = 0;
  private settings: GameSettings;
  private settingsReturnToPause = false;

  // Journal view state
  private journalTab: 'vessels' | 'mystery' = 'vessels';
  private selectedJournalVessel: HostSpecies = 'fox';
  private lastJournalState: StorySaveState | null = null;
  private lastActiveBody: BodySpecies = 'echo';

  constructor(settings: GameSettings, handlers: UIHandlers) {
    this.settings = { ...settings };

    for (const pt of COMPASS_POINTS) {
      const el = document.createElement('span');
      el.className = pt.cardinal ? 'compass-tick cardinal' : 'compass-tick';
      el.textContent = pt.label;
      this.compassTrack.appendChild(el);
      this.compassTicks.push({ el, angle: pt.angle });
    }
    this.compassMarker = document.createElement('div');
    this.compassMarker.className = 'compass-marker';
    this.compassTrack.appendChild(this.compassMarker);

    this.storyCompassMarker = document.createElement('div');
    this.storyCompassMarker.className = 'compass-marker story-marker';
    this.compassTrack.appendChild(this.storyCompassMarker);

    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      const hint = document.getElementById('menu-controls-hint');
      if (hint) {
        hint.textContent = 'Left Pad Move • Drag to Look • Touch Buttons to Possess, Exit & Use Abilities';
      }
    }

    document.getElementById('btn-new-game')?.addEventListener('click', () => handlers.onNewGame());
    this.btnContinue.addEventListener('click', () => handlers.onContinue());
    document.getElementById('btn-settings')?.addEventListener('click', () => {
      this.settingsReturnToPause = false;
      this.settingsModal.classList.add('open');
    });
    document.getElementById('btn-credits')?.addEventListener('click', () => {
      this.creditsModal.classList.add('open');
    });
    document.getElementById('btn-credits-close')?.addEventListener('click', () => {
      this.creditsModal.classList.remove('open');
    });

    document.getElementById('btn-resume')?.addEventListener('click', () => handlers.onResume());
    document.getElementById('btn-restart')?.addEventListener('click', () => handlers.onRestart());
    document.getElementById('btn-pause-settings')?.addEventListener('click', () => {
      this.settingsReturnToPause = true;
      this.pauseModal.classList.remove('open');
      this.settingsModal.classList.add('open');
    });
    document.getElementById('btn-main-menu')?.addEventListener('click', () => handlers.onMainMenu());

    this.btnHudCam.addEventListener('click', () => handlers.onCameraToggle());
    document.getElementById('btn-hud-journal')?.addEventListener('click', () => handlers.onJournalToggle());
    document.getElementById('btn-journal-close')?.addEventListener('click', () => handlers.onJournalToggle());
    document.getElementById('btn-hud-pause')?.addEventListener('click', () => handlers.onPauseClick());
    this.btnHudMute.addEventListener('click', () => handlers.onMuteToggle());

    this.tabJournalVessels.addEventListener('click', () => {
      this.journalTab = 'vessels';
      this.renderJournal();
    });
    this.tabJournalMystery.addEventListener('click', () => {
      this.journalTab = 'mystery';
      this.renderJournal();
    });

    document.getElementById('btn-play-again')?.addEventListener('click', () => handlers.onRestart());
    document.getElementById('btn-victory-menu')?.addEventListener('click', () => handlers.onMainMenu());

    this.syncSettingsInputs(settings);
    const emitSettings = () => {
      this.settings = {
        ...this.settings,
        masterVolume: parseFloat(this.setMaster.value),
        musicVolume: parseFloat(this.setMusic.value),
        sfxVolume: parseFloat(this.setSfx.value),
        sensitivity: parseFloat(this.setSens.value),
        invertY: this.setInvert.checked,
      };
      handlers.onSettingsChange({ ...this.settings });
    };
    this.setMaster.addEventListener('input', emitSettings);
    this.setMusic.addEventListener('input', emitSettings);
    this.setSfx.addEventListener('input', emitSettings);
    this.setSens.addEventListener('input', emitSettings);
    this.setInvert.addEventListener('change', emitSettings);
    document.getElementById('btn-settings-close')?.addEventListener('click', () => {
      this.settingsModal.classList.remove('open');
      if (this.settingsReturnToPause) {
        this.pauseModal.classList.add('open');
      }
    });
  }

  public syncSettingsInputs(settings: GameSettings): void {
    this.settings = { ...settings };
    this.setMaster.value = String(settings.masterVolume);
    this.setMusic.value = String(settings.musicVolume);
    this.setSfx.value = String(settings.sfxVolume);
    this.setSens.value = String(settings.sensitivity);
    this.setInvert.checked = settings.invertY;
    this.btnHudMute.textContent = settings.muted ? 'MUTE' : 'SFX';
  }

  public setHasSave(hasSave: boolean): void {
    this.btnContinue.classList.toggle('hidden', !hasSave);
  }

  public setScreen(screen: GameScreen): void {
    this.mainMenu.classList.toggle('hidden', screen !== 'title');
    this.hud.classList.toggle('visible', screen === 'playing');
    this.pauseModal.classList.toggle('open', screen === 'paused');
    this.victoryModal.classList.toggle('open', screen === 'gameover');
    if (screen !== 'paused') {
      this.settingsModal.classList.remove('open');
    }
    if (screen !== 'title') {
      this.creditsModal.classList.remove('open');
    }
    if (screen !== 'playing') {
      this.journalModal.classList.remove('open');
    }
  }

  public setJournalOpen(open: boolean, storyState?: StorySaveState, activeBody?: BodySpecies): void {
    if (open && storyState) {
      this.lastJournalState = storyState;
      if (activeBody) {
        this.lastActiveBody = activeBody;
        if (activeBody !== 'echo') {
          this.selectedJournalVessel = activeBody;
        }
      }
      this.renderJournal();
    }
    this.journalModal.classList.toggle('open', open);
  }

  private renderJournal(): void {
    const state = this.lastJournalState;
    if (!state) return;

    let completedCount = 0;
    for (const s of ALL_HOST_SPECIES) {
      if (state.vessels[s].completed) completedCount++;
    }
    const fragCount = state.unlockedFragments.length;
    this.journalProgressSub.textContent = `${completedCount} of 7 Vessel Storylines Completed • ${fragCount} of 7 Echo Fragments Unlocked`;

    this.tabJournalVessels.classList.toggle('active', this.journalTab === 'vessels');
    this.tabJournalMystery.classList.toggle('active', this.journalTab === 'mystery');
    this.journalViewVessels.style.display = this.journalTab === 'vessels' ? 'grid' : 'none';
    this.journalViewMystery.style.display = this.journalTab === 'mystery' ? 'block' : 'none';

    if (this.journalTab === 'vessels') {
      this.renderJournalVessels(state);
    } else {
      this.renderJournalMystery(state);
    }
  }

  private renderJournalVessels(state: StorySaveState): void {
    this.journalVesselList.innerHTML = '';
    for (const s of ALL_HOST_SPECIES) {
      const def = VESSEL_STORIES[s];
      const cfg = BODY_CONFIGS[s];
      const prog = state.vessels[s];

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `journal-vessel-item${this.selectedJournalVessel === s ? ' selected' : ''}`;

      const statusText = prog.completed
        ? 'DONE'
        : prog.started
          ? `${prog.stepIndex}/${def.steps.length}`
          : 'NEW';
      const statusClass = prog.completed ? 'done' : prog.started ? 'active' : '';
      const activeTag = this.lastActiveBody === s ? ' • Active' : '';

      btn.innerHTML = `
        <div class="journal-vessel-icon">${cfg.iconSvg}</div>
        <div class="journal-vessel-info">
          <div class="journal-vessel-name">${cfg.name}${activeTag}</div>
          <div class="journal-vessel-story">${def.storyTitle}</div>
        </div>
        <span class="journal-status-pill ${statusClass}">${statusText}</span>
      `;
      btn.addEventListener('click', () => {
        this.selectedJournalVessel = s;
        this.renderJournalVessels(state);
      });
      this.journalVesselList.appendChild(btn);
    }

    const s = this.selectedJournalVessel;
    const def = VESSEL_STORIES[s];
    const prog = state.vessels[s];
    const fragUnlocked = state.unlockedFragments.includes(def.fragment.id);

    const stepsHtml = def.steps
      .map((step, idx) => {
        const done = prog.completed || idx < prog.stepIndex;
        const current = !prog.completed && idx === prog.stepIndex;
        const rowClass = done ? 'done' : current ? 'current' : '';
        const prefix = done ? '✓ ' : current ? '◆ ' : '○ ';
        const memoryHtml = done ? `<div class="journal-step-memory">"${step.completionText}"</div>` : '';
        const descText =
          done || current || prog.started
            ? step.objective
            : 'Possess this vessel in The Forgotten Valley to begin its journey.';
        return `
          <div class="journal-step-row ${rowClass}">
            <div class="journal-step-title">${prefix}${idx + 1}. ${step.title}</div>
            <div class="journal-step-desc">${descText}</div>
            ${memoryHtml}
          </div>
        `;
      })
      .join('');

    const conclusionHtml = prog.completed
      ? `<div class="journal-step-row done"><div class="journal-step-title">★ Resolution</div><div class="journal-step-memory">"${def.conclusionLine}"</div></div>`
      : '';

    const fragHtml = fragUnlocked
      ? `
        <div class="journal-fragment-box">
          <div class="journal-fragment-head">Echo Fragment ${def.fragment.numeral}: ${def.fragment.title}</div>
          <div style="font-size:13px; line-height:1.5; color:var(--parchment); font-style:italic;">"${def.fragment.text}"</div>
        </div>
      `
      : `
        <div class="journal-fragment-box locked">
          <div class="journal-fragment-head">Echo Fragment ${def.fragment.numeral} — Locked</div>
          <div style="font-size:13px;">Complete ${def.characterName}'s storyline to recover this fragment of The Echo's origin.</div>
        </div>
      `;

    this.journalVesselDetail.innerHTML = `
      <div>
        <div class="journal-detail-char">${def.characterName} • ${def.characterRole}</div>
        <div class="journal-detail-title">${def.storyTitle}</div>
      </div>
      <div class="journal-detail-backstory">${def.backstory}</div>
      <div class="journal-steps-list">
        ${stepsHtml}
        ${conclusionHtml}
      </div>
      ${fragHtml}
    `;
  }

  private renderJournalMystery(state: StorySaveState): void {
    this.journalMysteryGrid.innerHTML = ALL_HOST_SPECIES.map((s) => {
      const def = VESSEL_STORIES[s];
      const unlocked = state.unlockedFragments.includes(def.fragment.id);
      if (unlocked) {
        return `
          <div class="journal-fragment-box">
            <div class="journal-fragment-head">Fragment ${def.fragment.numeral} • ${def.fragment.title}</div>
            <div style="font-size:12px; color:var(--teal); margin-bottom:4px;">${BODY_CONFIGS[s].name} — ${def.characterName}</div>
            <div style="font-size:13px; line-height:1.5; color:var(--parchment); font-style:italic;">"${def.fragment.text}"</div>
          </div>
        `;
      }
      return `
        <div class="journal-fragment-box locked">
          <div class="journal-fragment-head">Fragment ${def.fragment.numeral} — Unrecovered</div>
          <div style="font-size:12px; color:var(--muted); margin-bottom:4px;">Vessel: ${BODY_CONFIGS[s].name}</div>
          <div style="font-size:12px;">Complete "${def.storyTitle}" to unveil this memory.</div>
        </div>
      `;
    }).join('');

    if (state.unlockedFragments.length >= ALL_HOST_SPECIES.length) {
      this.journalMysteryRevelation.style.display = 'block';
      this.journalMysteryRevelation.innerHTML = `
        <div class="journal-detail-char">${ECHO_MYSTERY_REVELATION.subtitle}</div>
        <div class="journal-detail-title" style="margin-bottom:6px;">${ECHO_MYSTERY_REVELATION.title}</div>
        <div class="journal-detail-backstory" style="font-style:italic;">"${ECHO_MYSTERY_REVELATION.text}"</div>
      `;
    } else {
      this.journalMysteryRevelation.style.display = 'none';
    }
  }

  public updateStoryHUD(activeBody: BodySpecies, storyState: StorySaveState): void {
    let completed = 0;
    for (const s of ALL_HOST_SPECIES) {
      if (storyState.vessels[s].completed) completed++;
    }
    this.journalBadge.textContent = `${completed}/7`;

    if (activeBody === 'echo') {
      this.hudStoryObjective.classList.remove('visible');
      this.hudStoryObjective.innerHTML = '';
      return;
    }

    const def = VESSEL_STORIES[activeBody];
    const prog = storyState.vessels[activeBody];
    if (prog.completed) {
      this.hudStoryObjective.classList.add('visible');
      this.hudStoryObjective.innerHTML = `<b>${def.storyTitle}:</b> Story Complete ★ (Fragment ${def.fragment.numeral} Unlocked)`;
    } else {
      const step = def.steps[prog.stepIndex];
      if (step) {
        this.hudStoryObjective.classList.add('visible');
        this.hudStoryObjective.innerHTML = `<b>${def.storyTitle} (${prog.stepIndex + 1}/${def.steps.length}):</b> ${step.objective}`;
      } else {
        this.hudStoryObjective.classList.remove('visible');
      }
    }
  }

  public showStoryBanner(event: StoryBannerEvent): void {
    this.storyBannerSpeaker.textContent = event.speaker;
    this.storyBannerSub.textContent = event.subtitle;
    this.storyBannerText.textContent = `"${event.text}"`;
    this.storyBanner.classList.toggle('milestone', Boolean(event.isMilestone));
    this.storyBanner.classList.add('visible');
    this.storyBannerTimer = event.duration;
  }

  public updateStoryBanner(dt: number): void {
    if (this.storyBannerTimer > 0) {
      this.storyBannerTimer -= dt;
      if (this.storyBannerTimer <= 0) {
        this.storyBanner.classList.remove('visible');
      }
    }
  }

  public updateBody(body: BodySpecies): void {
    const cfg = BODY_CONFIGS[body];
    this.vesselIcon.innerHTML = cfg.iconSvg;
    this.vesselStateTag.textContent = cfg.speciesTag;
    this.vesselName.textContent = cfg.name;
    this.abilityName.textContent = cfg.abilityName;
    this.abilitySub.textContent = cfg.abilityDesc;
    this.controlsStrip.innerHTML = CONTROLS_BY_VESSEL[body];

    const showTel = body === 'car' || body === 'motorcycle' || body === 'drone' || body === 'bird';
    this.vesselTelemetry.classList.toggle('visible', showTel);
    if (!showTel) this.vesselTelemetry.innerHTML = '';
  }

  public updateTelemetry(body: BodySpecies, tel: VesselTelemetry): void {
    if (body === 'car' || body === 'motorcycle') {
      const boostBadge = tel.boosting ? ' <span class="tel-accent">BOOST</span>' : '';
      const brakeBadge = tel.braking ? ' <span class="tel-warn">BRAKE</span>' : '';
      this.vesselTelemetry.innerHTML = `<span class="tel-val">${tel.speedKmh}</span> <span class="tel-unit">KM/H</span>${boostBadge}${brakeBadge}`;
    } else if (body === 'drone') {
      const zoomStr = tel.zoomLevel > 1.05 ? ` · <b>${tel.zoomLevel.toFixed(1)}x</b>` : '';
      this.vesselTelemetry.innerHTML = `<span class="tel-unit">ALT</span> <span class="tel-val">${tel.altitude.toFixed(1)}m</span> · <span class="tel-unit">BAT</span> <span class="tel-val">${tel.battery}%</span>${zoomStr}`;
    } else if (body === 'bird') {
      this.vesselTelemetry.innerHTML = `<span class="tel-accent">${tel.flightMode}</span> · <span class="tel-unit">ALT</span> <span class="tel-val">${tel.altitude.toFixed(1)}m</span> · <span class="tel-unit">STM</span> <span class="tel-val">${tel.stamina}%</span>`;
    }
  }

  public updateAura(body: BodySpecies, scentActive: boolean, visionActive = false): void {
    this.screenAura.classList.toggle('scent-mode', scentActive);
    this.screenAura.classList.toggle('vision-mode', !scentActive && visionActive);
    this.screenAura.classList.toggle('echo-mode', !scentActive && !visionActive && body === 'echo');
  }

  public updateCameraMode(mode: CameraMode, body: BodySpecies, screen: GameScreen): void {
    const isHost = body !== 'echo';
    this.btnHudCam.classList.toggle('hidden', !isHost);
    const isFpp = isHost && mode === 'fpp';
    this.btnHudCam.classList.toggle('fpp-active', isFpp);
    this.btnHudCam.textContent = isFpp ? 'FPP' : 'TPP';
    this.droneFppHud.classList.toggle('visible', screen === 'playing' && body === 'drone' && isFpp);
  }

  public updateSyncOverlay(intensity: number, progress: number): void {
    const clamped = Math.max(0, Math.min(1, intensity));
    this.syncOverlay.style.opacity = clamped > 0.005 ? clamped.toFixed(3) : '0';
    if (clamped > 0.005) {
      const scale = 1.65 - progress * 1.15;
      this.syncRing.style.transform = `scale(${Math.max(0.25, scale).toFixed(3)})`;
      this.syncRing.style.opacity = Math.min(1, clamped * 1.35).toFixed(3);
    }
  }

  public updateStage(stage: MissionStage): void {
    const info = STAGE_INFO[stage];
    this.hudStageTag.textContent = info.tag;
    this.hudObjective.textContent = info.text;
  }

  public updateAbilityCooldown(readyFraction: number): void {
    this.abilityCdFill.style.width = `${Math.max(0, Math.min(100, readyFraction * 100))}%`;
  }

  public setContextPrompt(key: string | null, text: string | null): void {
    if (key && text) {
      this.promptKey.textContent = key;
      this.promptText.textContent = text;
      this.contextPrompt.classList.add('visible');
      this.reticle.classList.add('locked');
    } else {
      this.contextPrompt.classList.remove('visible');
      this.reticle.classList.remove('locked');
    }
  }

  public showToast(message: string, duration = 3.0): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.add('visible');
    this.toastTimer = duration;
  }

  public updateToast(dt: number): void {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) {
        this.toastEl.classList.remove('visible');
      }
    }
  }

  public updateCompass(
    cameraYaw: number,
    objectiveWorldAngle: number,
    storyWorldAngle: number | null = null
  ): void {
    const heading = -cameraYaw;
    const fovSpan = Math.PI * 0.72;

    const wrap = (a: number) => {
      let r = a;
      while (r > Math.PI) r -= Math.PI * 2;
      while (r < -Math.PI) r += Math.PI * 2;
      return r;
    };

    for (const t of this.compassTicks) {
      const diff = wrap(t.angle - heading);
      if (Math.abs(diff) > fovSpan * 0.55) {
        t.el.style.display = 'none';
      } else {
        t.el.style.display = 'block';
        const pct = 50 + (diff / fovSpan) * 100;
        t.el.style.left = `${pct}%`;
      }
    }

    const objDiff = wrap(objectiveWorldAngle - heading);
    const clampedPct = Math.max(6, Math.min(94, 50 + (objDiff / fovSpan) * 100));
    this.compassMarker.style.left = `${clampedPct}%`;

    if (storyWorldAngle !== null) {
      const stDiff = wrap(storyWorldAngle - heading);
      const stPct = Math.max(6, Math.min(94, 50 + (stDiff / fovSpan) * 100));
      this.storyCompassMarker.style.left = `${stPct}%`;
      this.storyCompassMarker.classList.add('visible');
    } else {
      this.storyCompassMarker.classList.remove('visible');
    }
  }

  public showVictory(elapsedSeconds: number, possessions: number): void {
    const mins = Math.floor(elapsedSeconds / 60);
    const secs = Math.floor(elapsedSeconds % 60);
    this.statTime.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    this.statPossessions.textContent = String(Math.max(3, possessions));
    this.setScreen('gameover');
  }
}
