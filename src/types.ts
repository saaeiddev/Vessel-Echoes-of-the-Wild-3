export type BodySpecies =
  | 'echo'
  | 'fox'
  | 'human'
  | 'stoneback'
  | 'car'
  | 'motorcycle'
  | 'drone'
  | 'bird';

export type HostSpecies = Exclude<BodySpecies, 'echo'>;

export type VesselCategory =
  | 'spirit'
  | 'biological'
  | 'mechanical'
  | 'aerial_mechanical'
  | 'aerial_biological';

export type CameraMode = 'fpp' | 'tpp';

export type FppMeshHideMode = 'none' | 'head_only' | 'glass_only' | 'full';

export interface FppCameraProfile {
  /** Local eye/cockpit offset relative to host root (forward = -Z, up = +Y, right = +X). */
  eyeOffset: [number, number, number];
  /** Field of view in degrees when in FPP. */
  fov: number;
  /** Minimum pitch (radians, negative = looking UP in our camPitch convention, clamped nicely). */
  pitchMin: number;
  /** Maximum pitch (radians, positive = looking DOWN). */
  pitchMax: number;
  /** Vertical stride bob amplitude (meters). */
  bobAmpY: number;
  /** Lateral stride sway amplitude (meters). */
  bobAmpX: number;
  /** Stride bob frequency multiplier. */
  bobFreq: number;
  /** Gentle idle breathing vertical amplitude (meters). */
  breathAmp: number;
  /** Idle breathing speed (rad/s). */
  breathFreq: number;
  /** How much of host pose.roll transfers to FPP camera roll (0 = horizon-locked, 0.6 = motorcycle lean). */
  rollFactor: number;
  /** How much of host pose.pitch transfers to FPP camera pitch. */
  pitchFactor: number;
  /** How much of host pose.heave transfers to FPP camera Y. */
  heaveFactor: number;
  /** Minimum height above terrain in meters to prevent ground clipping. */
  minGroundClearance: number;
  /** Which host meshes to hide/adjust while in FPP to prevent clipping. */
  hideMode: FppMeshHideMode;
}

export type GameScreen = 'title' | 'playing' | 'paused' | 'cinematic' | 'gameover';

export type MissionStage = 1 | 2 | 3 | 4 | 5;
// 1: Discover Fox & pass burrow
// 2: Discover Human Scout & open ancient gate
// 3: Discover Stoneback & smash cracked wall
// 4: Reach Sanctuary & awaken altar
// 5: Completed

export interface BodyConfig {
  id: BodySpecies;
  name: string;
  speciesTag: string;
  category: VesselCategory;
  moveSpeed: number;
  sprintSpeed: number;
  accel: number;
  turnSpeed: number;
  jumpVelocity: number;
  gravity: number;
  radius: number;
  height: number;
  canFloat: boolean;
  cameraDistance: number;
  cameraMinDist: number;
  cameraMaxDist: number;
  cameraHeight: number;
  cameraFov: number;
  fpp: FppCameraProfile;
  stepInterval: number;
  abilityName: string;
  abilityDesc: string;
  abilityCooldown: number;
  iconSvg: string;
}

export type BirdFlightMode = 'PERCHED' | 'FLAP' | 'GLIDE' | 'DIVE';

export interface VesselTelemetry {
  speedKmh: number;
  altitude: number;
  battery: number;      // 0..100 (Drone)
  stamina: number;      // 0..100 (Bird)
  flightMode: BirdFlightMode;
  braking: boolean;
  boosting: boolean;
  skidIntensity: number; // 0..1
  rotorThrottle: number; // 0..1
  zoomLevel: number;     // 1.0..3.0 (Drone optical zoom)
}

export interface GameSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  sensitivity: number;
  invertY: boolean;
  muted: boolean;
}

export interface VesselStoryProgress {
  started: boolean;
  stepIndex: number;
  completed: boolean;
}

export interface StorySaveState {
  vessels: Record<HostSpecies, VesselStoryProgress>;
  unlockedFragments: string[];
}

export interface SaveData {
  schemaVersion: number;
  stage: MissionStage;
  activeBody: BodySpecies;
  gateOpen: boolean;
  wallShattered: boolean;
  foxPassedTunnel: boolean;
  elapsedTime: number;
  possessionsCount: number;
  positions: Record<BodySpecies, { x: number; y: number; z: number }>;
  storyState?: StorySaveState;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  lives: number;
  stage: MissionStage;
  activeBody: BodySpecies;
  gateOpen: boolean;
  wallShattered: boolean;
  scentActive: boolean;
  visionActive: boolean;
  possessing: boolean;
  targetHost: string | null;
  speedKmh: number;
  altitude: number;
  journalOpen: boolean;
  storiesCompleted: number;
  fragmentsUnlocked: number;
  activeStoryStep: string | null;
  cameraMode: CameraMode;
  cameraBlend: number;
  player: { x: number; y: number; z: number; yaw: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
  teleportToStage(stage: MissionStage): void;
  teleportToVessel(species: BodySpecies): void;
  teleportToStoryObjective(species: HostSpecies): boolean;
  openJournal(): void;
  closeJournal(): void;
  toggleCameraMode(): CameraMode;
  setCameraMode(mode: CameraMode): void;
  triggerPossess(): boolean;
  triggerExit(): boolean;
  triggerAbility(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
