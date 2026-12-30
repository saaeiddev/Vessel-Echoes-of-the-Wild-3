import * as THREE from 'three';
import type { BodySpecies, HostSpecies, StorySaveState, VesselStoryProgress } from './types';

export type StoryTriggerKind = 'reach' | 'ability_at' | 'speed_through';

export interface StoryStepDef {
  id: string;
  title: string;
  objective: string;
  kind: StoryTriggerKind;
  position: { x: number; y: number; z: number };
  /** If true, y is treated as height above terrain; otherwise absolute world y (for aerial nodes). */
  yAboveTerrain?: boolean;
  radius: number;
  /** Minimum speed in km/h for 'speed_through' steps. */
  minSpeedKmh?: number;
  /** Visual marker style in the 3D world. */
  markerStyle: 'scent' | 'cairn' | 'monolith' | 'milepost' | 'gate' | 'relay' | 'skyring';
  /** Poetic narrative memory shown upon completing this step. */
  completionText: string;
  /** Optional contextual prompt text when player is in range and needs to press F. */
  promptText?: string;
}

export interface EchoFragmentDef {
  id: string;
  numeral: string;
  title: string;
  sourceVessel: HostSpecies;
  text: string;
}

export interface VesselStoryDef {
  species: HostSpecies;
  storyTitle: string;
  characterName: string;
  characterRole: string;
  backstory: string;
  introLine: string;
  conclusionLine: string;
  accentColor: number;
  steps: StoryStepDef[];
  fragment: EchoFragmentDef;
}

export const ALL_HOST_SPECIES: readonly HostSpecies[] = [
  'fox',
  'human',
  'stoneback',
  'car',
  'motorcycle',
  'drone',
  'bird',
] as const;

export const ECHO_MYSTERY_REVELATION = {
  title: 'The Origin of The Echo',
  subtitle: 'All Seven Fragments Reunited',
  text:
    'The Echo was never an intruder in the Forgotten Valley. Long ago, when the valley\'s living harmony fractured, a single guardian consciousness dissolved its own form into the wind so that no creature, wanderer, or silent machine would be left unheard. By walking in paws, hands, stone, wheels, rotors, and wings, The Echo has remembered what it truly is: the living memory of the valley itself, awake once more.',
};

export const VESSEL_STORIES: Record<HostSpecies, VesselStoryDef> = {
  fox: {
    species: 'fox',
    storyTitle: "The Lost Kit's Trail",
    characterName: 'Ember',
    characterRole: 'Young Red Vixen',
    backstory:
      'When a low tremor shook the southern pines, Ember was separated from her kit. Guided by sharp instincts and a nose tuned to warm pine and milk-fur, she refuses to abandon the trail.',
    introLine:
      'Warm earth beneath quick paws. A familiar scent—pine needles and kit-fur—drifts northeast toward the mossy ridge.',
    conclusionLine:
      'Tucked beneath ancient roots, tiny pawprints curve safely toward high ferns. Ember\'s racing heart settles—her kit survived the tremor.',
    accentColor: 0xf5c85c,
    steps: [
      {
        id: 'fox_1',
        title: 'Catch the First Scent',
        objective: 'Reach the sunlit hollow and activate Scent Vision [F] to lock onto the kit\'s trail.',
        kind: 'ability_at',
        position: { x: 6.5, y: 0.9, z: 21.5 },
        yAboveTerrain: true,
        radius: 6.0,
        markerStyle: 'scent',
        promptText: 'Use Scent Vision [F] to Track Kit',
        completionText:
          'Golden scent-threads flare through the ferns—small paws ran straight toward the low rocky burrow.',
      },
      {
        id: 'fox_2',
        title: 'Slip Beneath the Ridge',
        objective: 'Follow the glowing scent through the low rocky burrow into the Sunken Ruins.',
        kind: 'reach',
        position: { x: 14.0, y: 0.9, z: -4.0 },
        yAboveTerrain: true,
        radius: 5.5,
        markerStyle: 'scent',
        completionText:
          'Cool ruin stone carries the scent eastward. Even in the shadow of old walls, the kit kept moving.',
      },
      {
        id: 'fox_3',
        title: 'The Sheltered Den-Stone',
        objective: 'Reach the mossy eastern alcove and use Scent Vision [F] to inspect the shelter.',
        kind: 'ability_at',
        position: { x: 20.5, y: 0.9, z: -12.5 },
        yAboveTerrain: true,
        radius: 5.5,
        markerStyle: 'scent',
        promptText: 'Inspect Sheltered Den-Stone [F]',
        completionText:
          'A warm nest of dried bracken and fresh tracks heading safely uphill. Ember\'s den-mate is alive and safe.',
      },
    ],
    fragment: {
      id: 'frag_fox',
      numeral: 'I',
      title: 'The First Breath',
      sourceVessel: 'fox',
      text:
        'Before stone or steel, The Echo moved as a quiet ripple in the valley\'s wind—answering the first instinct of every living thing: to find what was lost.',
    },
  },

  human: {
    species: 'human',
    storyTitle: "The Cartographer's Oath",
    characterName: 'Maren Vance',
    characterRole: 'Valley Field Cartographer',
    backstory:
      'Ten years ago, Maren\'s mentor vanished while charting the Forgotten Valley\'s impossible acoustics. Maren returned with brass compass and field journal to finish the survey and learn the valley\'s true history.',
    introLine:
      'Ink-stained fingers, a brass compass humming softly against your palm. Maren swore she would not leave until the valley\'s map was whole.',
    conclusionLine:
      'The compass needle stills at true north. Maren\'s chart reveals the truth: these ruins were never a fortress, but a chorus built to listen.',
    accentColor: 0x5ef2df,
    steps: [
      {
        id: 'human_1',
        title: 'Transcribe the Courtyard Cairn',
        objective: 'Inspect the eastern ruin survey cairn and use Ancient Resonance [F].',
        kind: 'ability_at',
        position: { x: 18.5, y: 1.1, z: -9.5 },
        yAboveTerrain: true,
        radius: 5.5,
        markerStyle: 'cairn',
        promptText: 'Transcribe Survey Cairn [F]',
        completionText:
          '"Survey Mark III—still intact. My mentor carved a note in the margin: the stones hum whenever the watcher is near."',
      },
      {
        id: 'human_2',
        title: 'Log the Rune Frequency',
        objective: 'Use Ancient Resonance [F] at the Ancient Rune Pedestal to record its harmonic.',
        kind: 'ability_at',
        position: { x: 9.2, y: 1.2, z: -14.2 },
        yAboveTerrain: true,
        radius: 5.5,
        markerStyle: 'cairn',
        promptText: 'Record Rune Harmonic [F]',
        completionText:
          'The pedestal chimes in a clean fifth. Maren sketches the resonance curve—the river gate answers the same frequency.',
      },
      {
        id: 'human_3',
        title: 'Triangulate the River Bridge',
        objective: 'Stand upon the ancient stone bridge and trigger Ancient Resonance [F].',
        kind: 'ability_at',
        position: { x: 0.0, y: 1.2, z: -22.0 },
        yAboveTerrain: true,
        radius: 6.0,
        markerStyle: 'cairn',
        promptText: 'Complete Valley Triangulation [F]',
        completionText:
          'Three bearings converge on the northern Sanctuary. Maren closes her notebook with a quiet breath—her mentor\'s oath is fulfilled.',
      },
    ],
    fragment: {
      id: 'frag_human',
      numeral: 'II',
      title: 'The Margin Note',
      sourceVessel: 'human',
      text:
        'In the margin of an old survey map, a steady hand wrote: "The consciousness in this valley has no face of its own—it borrows ours to remember how to mend."',
    },
  },

  stoneback: {
    species: 'stoneback',
    storyTitle: 'Weight of the Covenant',
    characterName: 'Korr-Vael',
    characterRole: 'Ancient Gorge Guardian',
    backstory:
      'Carved from living basalt when the valley was young, Korr-Vael slumbered through centuries of moss and rain. Now fractured monoliths choke the gorge, and the guardian\'s ancient pact demands the path be cleared.',
    introLine:
      'Moss cracks across granite shoulders. An ancient covenant stirs in the marrow of the stone: clear the corrupted monoliths from the sacred gorge.',
    conclusionLine:
      'Granite dust drifts over tranquil moss. Korr-Vael lowers its massive brow—the covenant sworn in an older age is honored at last.',
    accentColor: 0xffa64d,
    steps: [
      {
        id: 'sb_1',
        title: 'Break the Western Monolith',
        objective: 'Approach the fractured monolith in the western Basalt Gorge and use Seismic Smash [F].',
        kind: 'ability_at',
        position: { x: -16.0, y: 1.4, z: -35.5 },
        yAboveTerrain: true,
        radius: 6.8,
        markerStyle: 'monolith',
        promptText: 'Shatter Corrupted Monolith [F]',
        completionText:
          'The dark stone splits with a ringing thunderclap, releasing a plume of warm amber light back into the gorge.',
      },
      {
        id: 'sb_2',
        title: 'Clear the Gorge Threshold',
        objective: 'Smash through the Cracked Stone Wall at the northern gorge pass [F].',
        kind: 'ability_at',
        position: { x: -14.0, y: 1.4, z: -48.0 },
        yAboveTerrain: true,
        radius: 7.5,
        markerStyle: 'monolith',
        promptText: 'Break the Gorge Seal [F]',
        completionText:
          'The barrier gives way under Korr-Vael\'s weight. Beyond the rubble, the Sanctuary air smells of rain and old cedar.',
      },
      {
        id: 'sb_3',
        title: 'Cleanse the Sanctuary Monolith',
        objective: 'Shatter the final corrupted monolith beside the Sanctuary grove with Seismic Smash [F].',
        kind: 'ability_at',
        position: { x: -7.5, y: 1.4, z: -62.0 },
        yAboveTerrain: true,
        radius: 6.8,
        markerStyle: 'monolith',
        promptText: 'Cleanse Final Monolith [F]',
        completionText:
          'The last corrupted shard crumbles to bright gravel. A deep harmonic hum rises from the earth in gratitude.',
      },
    ],
    fragment: {
      id: 'frag_stoneback',
      numeral: 'III',
      title: 'The Stone Memory',
      sourceVessel: 'stoneback',
      text:
        'The Stonebacks did not raise the Sanctuary for kings. They built it for a spirit that surrendered its own body so the valley\'s fractures could heal.',
    },
  },

  car: {
    species: 'car',
    storyTitle: 'The Last Expedition',
    characterName: 'Unit 04 "Pathfinder"',
    characterRole: 'Abandoned Survey Rover',
    backstory:
      'Left parked beneath the Western Outpost awning when the valley\'s mist closed the roads, Unit 04 still carries its crew\'s unfinished field logs—waiting for someone to complete the southern beacon loop.',
    introLine:
      'The ignition catches with a weathered cough. A faded dash note reads: "Flash the three southern mileposts before the fog closes the pass."',
    conclusionLine:
      'The dashboard telemetry flips to steady emerald. After years beneath pine needles, Unit 04 has finally delivered its crew\'s last log home.',
    accentColor: 0xffe08a,
    steps: [
      {
        id: 'car_1',
        title: 'Illuminate Milepost Alpha',
        objective: 'Drive to the western roadside milepost and flash High-Beam Pulse [F].',
        kind: 'ability_at',
        position: { x: -21.0, y: 1.0, z: 18.0 },
        yAboveTerrain: true,
        radius: 7.5,
        markerStyle: 'milepost',
        promptText: 'Flash High-Beam Pulse [F] at Milepost Alpha',
        completionText:
          'Optical reflectors flare back in gold—Field Log 04-A recovered: "Compass anomalies intensify south of the ridge."',
      },
      {
        id: 'car_2',
        title: 'Illuminate Milepost Beta',
        objective: 'Drive across the southern forest road to Milepost Beta and pulse High-Beams [F].',
        kind: 'ability_at',
        position: { x: 0.0, y: 1.0, z: 35.5 },
        yAboveTerrain: true,
        radius: 7.5,
        markerStyle: 'milepost',
        promptText: 'Flash High-Beam Pulse [F] at Milepost Beta',
        completionText:
          'Field Log 04-B synced: "The engines hum even with the keys pulled. Something gentle is riding alongside the convoy."',
      },
      {
        id: 'car_3',
        title: 'Transmit at Overlook Beacon',
        objective: 'Drive to the southern overlook beacon and trigger High-Beam Pulse [F] to complete transmission.',
        kind: 'ability_at',
        position: { x: -16.5, y: 1.0, z: 42.0 },
        yAboveTerrain: true,
        radius: 7.5,
        markerStyle: 'milepost',
        promptText: 'Transmit Expedition Logs [F]',
        completionText:
          'All three field logs archive cleanly. Unit 04\'s headlights dim to a warm, resting amber—its final expedition complete.',
      },
    ],
    fragment: {
      id: 'frag_car',
      numeral: 'IV',
      title: 'Field Log 04-C',
      sourceVessel: 'car',
      text:
        'Expedition sensors logged an impossible bio-electric pulse: a consciousness without mass, stepping smoothly from living roots into weathered steel.',
    },
  },

  motorcycle: {
    species: 'motorcycle',
    storyTitle: 'The Unfinished Run',
    characterName: 'Kestrel-2',
    characterRole: 'Valley Courier Scrambler',
    backstory:
      'Built for narrow dirt trails and brisk dusk deliveries, Kestrel-2 was left idling beside the Eastern Ranger Camp when its rider chased a strange blue light into the ruins—leaving one final dispatch undelivered.',
    introLine:
      'The twin-cylinder purrs awake, hungry for gravel. A brass tag swings from the bars: "Beat the dusk across the southern loop."',
    conclusionLine:
      'Gravel settles behind the rear tire as the engine ticks down in triumph. The courier\'s unfinished run is finally on the clock—and won.',
    accentColor: 0xff8a5c,
    steps: [
      {
        id: 'moto_1',
        title: 'Eastern Trail Gate',
        objective: 'Ride through the first courier trail gate along the eastern clearing.',
        kind: 'reach',
        position: { x: 21.5, y: 1.0, z: 16.5 },
        yAboveTerrain: true,
        radius: 5.5,
        markerStyle: 'gate',
        completionText:
          'Gate One cleared! The suspension bites clean into the dirt as the trail opens south.',
      },
      {
        id: 'moto_2',
        title: 'Southern Meadow Hairpin',
        objective: 'Carve across the sunlit meadow through the southern courier gate.',
        kind: 'reach',
        position: { x: 8.5, y: 1.0, z: 43.0 },
        yAboveTerrain: true,
        radius: 6.0,
        markerStyle: 'gate',
        completionText:
          'Gate Two cleared! Wind rushes past the fairing—one final sprint back toward the Ranger Camp!',
      },
      {
        id: 'moto_3',
        title: 'The Ridge Sprint Finish',
        objective: 'Blast through the Ranger Camp finish gate at speed (30+ km/h) or with Overdrive [F]!',
        kind: 'speed_through',
        position: { x: 19.5, y: 1.0, z: 32.5 },
        yAboveTerrain: true,
        radius: 6.5,
        minSpeedKmh: 28,
        markerStyle: 'gate',
        completionText:
          'Finish gate crossed at full song! Inside the saddlebag, the courier\'s final dispatch glows with quiet closure.',
      },
    ],
    fragment: {
      id: 'frag_moto',
      numeral: 'V',
      title: "The Courier's Dispatch",
      sourceVessel: 'motorcycle',
      text:
        'An undelivered letter tucked in the saddlebag reads: "This valley isn\'t deserted. Something kind rides beside us, learning how we feel the wind."',
    },
  },

  drone: {
    species: 'drone',
    storyTitle: 'Signal in the Canopy',
    characterName: 'Relay-7',
    characterRole: 'Stranded Survey Quadcopter',
    backstory:
      'Deployed to map the valley\'s canopy resonance, Relay-7 lost its uplink when a geomagnetic pulse swept the ridge. Three aerial relay nodes still drift above the treetops, waiting for a clean handshake.',
    introLine:
      'Four rotors spin to a crisp hum. Diagnostics blink amber: "3 canopy relay nodes offline. Ascend and scan with Aerial Vision [F]."',
    conclusionLine:
      'Uplink restored to 100%. Relay-7\'s spectral waveform resolves into a single luminous signature—matching The Echo beat for beat.',
    accentColor: 0x5ef2df,
    steps: [
      {
        id: 'drone_1',
        title: 'Canopy Relay Alpha',
        objective: 'Ascend above the southern forest canopy and scan Relay Alpha with Aerial Vision [F].',
        kind: 'ability_at',
        position: { x: -10.0, y: 11.5, z: 14.0 },
        yAboveTerrain: false,
        radius: 8.0,
        markerStyle: 'relay',
        promptText: 'Scan Canopy Relay Alpha [F]',
        completionText:
          'Relay Alpha synced. Faint acoustic echoes bounce north from the Sunken Ruin Courtyard.',
      },
      {
        id: 'drone_2',
        title: 'Ruins Relay Beta',
        objective: 'Fly over the ridge to hover above the Sunken Ruins and scan Relay Beta [F].',
        kind: 'ability_at',
        position: { x: 13.0, y: 12.5, z: -12.0 },
        yAboveTerrain: false,
        radius: 8.5,
        markerStyle: 'relay',
        promptText: 'Scan Ruins Relay Beta [F]',
        completionText:
          'Relay Beta locked. Triangulating primary signal source: high above the northern Sanctuary spire.',
      },
      {
        id: 'drone_3',
        title: 'Sanctuary Uplink Gamma',
        objective: 'Soar above the Sanctuary of Echoes and trigger Aerial Vision [F] to restore full uplink.',
        kind: 'ability_at',
        position: { x: -16.0, y: 14.0, z: -62.0 },
        yAboveTerrain: false,
        radius: 9.5,
        markerStyle: 'relay',
        promptText: 'Restore Valley Uplink [F]',
        completionText:
          'Full valley mesh online. Every living heart and silent machine below pulses on one shared harmonic.',
      },
    ],
    fragment: {
      id: 'frag_drone',
      numeral: 'VI',
      title: 'Telemetry Harmonic',
      sourceVessel: 'drone',
      text:
        'Relay-7\'s spectral log confirms the impossible: the fox, the ruins, the rover, and the wind all share one quiet carrier wave.',
    },
  },

  bird: {
    species: 'bird',
    storyTitle: 'The Skyward Vigil',
    characterName: 'Aurelia',
    characterRole: 'Golden Valley Falcon',
    backstory:
      'For seasons, Aurelia kept watch over the Forgotten Valley\'s high thermals. When the ancient stones grew quiet, the skyways thinned. Now she reclaims her ancestral flight path from waterfall to Sanctuary peak.',
    introLine:
      'Warm air lifts beneath golden pinions. Far below, the emerald valley unfolds—waiting for its skyward watcher to return.',
    conclusionLine:
      'A clear, ringing cry echoes off the cliffs. Aurelia folds into a serene glide—the skyward vigil is unbroken once more.',
    accentColor: 0xf7d86e,
    steps: [
      {
        id: 'bird_1',
        title: 'The Waterfall Thermal',
        objective: 'Soar through the high sky-ring above the western waterfall cliff.',
        kind: 'reach',
        position: { x: -20.0, y: 14.0, z: -18.0 },
        yAboveTerrain: false,
        radius: 8.5,
        markerStyle: 'skyring',
        completionText:
          'Cool mist brushes golden feathers as Aurelia catches the waterfall updraft.',
      },
      {
        id: 'bird_2',
        title: 'Crossing the Turquoise Span',
        objective: 'Glide across the valley through the central sky-ring above the river bridge.',
        kind: 'reach',
        position: { x: 2.0, y: 15.5, z: -20.0 },
        yAboveTerrain: false,
        radius: 8.5,
        markerStyle: 'skyring',
        completionText:
          'Beneath your wings, the river glints like liquid jade—guiding your gaze toward the northern peak.',
      },
      {
        id: 'bird_3',
        title: 'Vigil Above the Sanctuary',
        objective: 'Fly high above the Sanctuary grove and invoke Eagle Vision [F] to witness the valley whole.',
        kind: 'ability_at',
        position: { x: -16.0, y: 16.5, z: -64.0 },
        yAboveTerrain: false,
        radius: 10.5,
        markerStyle: 'skyring',
        promptText: 'Invoke Eagle Vision [F] Over Sanctuary',
        completionText:
          'From the highest thermal, every path, vessel, and ancient stone gleams as one living tapestry.',
      },
    ],
    fragment: {
      id: 'frag_bird',
      numeral: 'VII',
      title: 'The View From Above',
      sourceVessel: 'bird',
      text:
        'Seen from the clouds, the mystery resolves: The Echo is the valley\'s own awakened memory, borrowing wings and paws to feel alive again.',
    },
  },
};

export function createDefaultStorySaveState(): StorySaveState {
  const vessels = {} as Record<HostSpecies, VesselStoryProgress>;
  for (const s of ALL_HOST_SPECIES) {
    vessels[s] = { started: false, stepIndex: 0, completed: false };
  }
  return {
    vessels,
    unlockedFragments: [],
  };
}

export function normalizeStorySaveState(raw: unknown): StorySaveState {
  const def = createDefaultStorySaveState();
  if (!raw || typeof raw !== 'object') return def;
  const obj = raw as Partial<StorySaveState>;
  const rawVessels = (obj.vessels && typeof obj.vessels === 'object' ? obj.vessels : {}) as Partial<
    Record<HostSpecies, Partial<VesselStoryProgress>>
  >;

  const unlockedSet = new Set<string>(
    Array.isArray(obj.unlockedFragments)
      ? obj.unlockedFragments.filter((x): x is string => typeof x === 'string')
      : []
  );

  for (const s of ALL_HOST_SPECIES) {
    const v = rawVessels[s];
    const maxSteps = VESSEL_STORIES[s].steps.length;
    if (v && typeof v === 'object') {
      const completed = Boolean(v.completed);
      const stepIndex = completed
        ? maxSteps
        : Number.isFinite(v.stepIndex)
          ? Math.max(0, Math.min(maxSteps, Math.floor(Number(v.stepIndex))))
          : 0;
      def.vessels[s] = {
        started: Boolean(v.started) || stepIndex > 0 || completed,
        stepIndex,
        completed,
      };
      if (completed) {
        unlockedSet.add(VESSEL_STORIES[s].fragment.id);
      }
    }
  }

  def.unlockedFragments = Array.from(unlockedSet);
  return def;
}

export interface StoryBannerEvent {
  speaker: string;
  subtitle: string;
  text: string;
  duration: number;
  isMilestone?: boolean;
}

export interface StoryUpdateResult {
  banner?: StoryBannerEvent;
  toast?: string;
  changed: boolean;
  playSound?: 'story_step' | 'story_complete' | 'monolith_smash';
  smashPosition?: THREE.Vector3;
}

export class StoryManager {
  public state: StorySaveState = createDefaultStorySaveState();

  public loadState(saved?: StorySaveState | null): void {
    this.state = normalizeStorySaveState(saved);
  }

  public cloneState(): StorySaveState {
    const vessels = {} as Record<HostSpecies, VesselStoryProgress>;
    for (const s of ALL_HOST_SPECIES) {
      vessels[s] = { ...this.state.vessels[s] };
    }
    return {
      vessels,
      unlockedFragments: [...this.state.unlockedFragments],
    };
  }

  public getActiveStep(species: HostSpecies): StoryStepDef | null {
    const prog = this.state.vessels[species];
    if (prog.completed) return null;
    const def = VESSEL_STORIES[species];
    return def.steps[prog.stepIndex] ?? null;
  }

  public getCompletedCount(): number {
    let count = 0;
    for (const s of ALL_HOST_SPECIES) {
      if (this.state.vessels[s].completed) count++;
    }
    return count;
  }

  public getStepWorldPosition(
    step: StoryStepDef,
    getTerrainHeight: (x: number, z: number) => number
  ): THREE.Vector3 {
    const y = step.yAboveTerrain
      ? getTerrainHeight(step.position.x, step.position.z) + step.position.y
      : step.position.y;
    return new THREE.Vector3(step.position.x, y, step.position.z);
  }

  /**
   * Called when The Echo enters a vessel. Triggers the vessel's unique story intro on first possession.
   */
  public onPossessVessel(species: HostSpecies): StoryUpdateResult {
    const prog = this.state.vessels[species];
    const def = VESSEL_STORIES[species];
    if (!prog.started) {
      prog.started = true;
      return {
        changed: true,
        playSound: 'story_step',
        banner: {
          speaker: `${def.characterName} — ${def.storyTitle}`,
          subtitle: 'Vessel Story Awakened • Press [J] for Journal',
          text: def.introLine,
          duration: 6.0,
        },
      };
    }
    return { changed: false };
  }

  /**
   * Evaluates proximity-based ('reach' and 'speed_through') story steps each frame.
   */
  public evaluateProximity(
    body: BodySpecies,
    pos: THREE.Vector3,
    speedKmh: number,
    boosting: boolean,
    getTerrainHeight: (x: number, z: number) => number
  ): StoryUpdateResult {
    if (body === 'echo') return { changed: false };
    const step = this.getActiveStep(body);
    if (!step) return { changed: false };
    if (step.kind !== 'reach' && step.kind !== 'speed_through') {
      return { changed: false };
    }

    const target = this.getStepWorldPosition(step, getTerrainHeight);
    const isAerial = body === 'drone' || body === 'bird';
    const dist = isAerial
      ? pos.distanceTo(target)
      : Math.hypot(pos.x - target.x, pos.z - target.z);

    if (dist <= step.radius) {
      if (step.kind === 'speed_through') {
        const minSpeed = step.minSpeedKmh ?? 25;
        if (speedKmh < minSpeed && !boosting) {
          return { changed: false };
        }
      }
      return this.completeCurrentStep(body, target);
    }
    return { changed: false };
  }

  /**
   * Evaluates ability-triggered ('ability_at' and optionally 'speed_through' with boost) story steps.
   */
  public onAbilityUsed(
    body: BodySpecies,
    pos: THREE.Vector3,
    getTerrainHeight: (x: number, z: number) => number
  ): StoryUpdateResult {
    if (body === 'echo') return { changed: false };
    const step = this.getActiveStep(body);
    if (!step) return { changed: false };
    if (step.kind !== 'ability_at' && step.kind !== 'speed_through') {
      return { changed: false };
    }

    const target = this.getStepWorldPosition(step, getTerrainHeight);
    const isAerial = body === 'drone' || body === 'bird';
    const dist = isAerial
      ? pos.distanceTo(target)
      : Math.hypot(pos.x - target.x, pos.z - target.z);

    if (dist <= step.radius) {
      return this.completeCurrentStep(body, target);
    }
    return { changed: false };
  }

  /**
   * Returns a contextual [F] prompt if the active vessel is standing inside an 'ability_at' story node.
   */
  public getContextPrompt(
    body: BodySpecies,
    pos: THREE.Vector3,
    getTerrainHeight: (x: number, z: number) => number
  ): { key: string; text: string } | null {
    if (body === 'echo') return null;
    const step = this.getActiveStep(body);
    if (!step || step.kind !== 'ability_at') return null;

    const target = this.getStepWorldPosition(step, getTerrainHeight);
    const isAerial = body === 'drone' || body === 'bird';
    const dist = isAerial
      ? pos.distanceTo(target)
      : Math.hypot(pos.x - target.x, pos.z - target.z);

    if (dist <= step.radius) {
      return {
        key: 'F',
        text: step.promptText ?? step.title,
      };
    }
    return null;
  }

  private completeCurrentStep(species: HostSpecies, worldTarget: THREE.Vector3): StoryUpdateResult {
    const prog = this.state.vessels[species];
    const def = VESSEL_STORIES[species];
    const step = def.steps[prog.stepIndex];
    if (!step) return { changed: false };

    prog.started = true;
    prog.stepIndex += 1;

    const isMonolith = step.markerStyle === 'monolith';
    const isFinished = prog.stepIndex >= def.steps.length;

    if (isFinished) {
      prog.completed = true;
      if (!this.state.unlockedFragments.includes(def.fragment.id)) {
        this.state.unlockedFragments.push(def.fragment.id);
      }
      const totalDone = this.getCompletedCount();
      const allDone = totalDone >= ALL_HOST_SPECIES.length;
      return {
        changed: true,
        playSound: 'story_complete',
        smashPosition: isMonolith ? worldTarget : undefined,
        toast: allDone
          ? 'All 7 Echo Fragments Reunited! Open Journal [J] to read The Origin of The Echo.'
          : `Storyline Complete: ${def.storyTitle} • Echo Fragment ${def.fragment.numeral} Unlocked [J]`,
        banner: {
          speaker: `${def.characterName} — Story Complete`,
          subtitle: `Echo Fragment ${def.fragment.numeral}: "${def.fragment.title}" (${totalDone}/7)`,
          text: def.conclusionLine,
          duration: 6.8,
          isMilestone: true,
        },
      };
    }

    return {
      changed: true,
      playSound: isMonolith ? 'monolith_smash' : 'story_step',
      smashPosition: isMonolith ? worldTarget : undefined,
      banner: {
        speaker: `${def.characterName} — ${step.title}`,
        subtitle: `${def.storyTitle} (${prog.stepIndex}/${def.steps.length})`,
        text: step.completionText,
        duration: 5.2,
      },
    };
  }
}

/**
 * Lightweight 3D visual markers for the active vessel's current story objective.
 * Renders a clear, diegetic beacon tailored to the vessel's theme (scent wisps, cairn,
 * corrupted monolith, roadside milepost, courier trail gate, aerial relay, or sky ring)
 * without adding extra shadow-casting lights or shader recompiles.
 */
export class StoryWorldVisuals {
  private group = new THREE.Group();
  private activeMarkerGroup = new THREE.Group();
  private ringMesh: THREE.Mesh;
  private pillarMesh: THREE.Mesh;
  private coreMesh: THREE.Mesh;
  private monolithMesh: THREE.Mesh;
  private gateArchGroup = new THREE.Group();
  private skyRingMesh: THREE.Mesh;

  private time = 0;
  private currentStyle: StoryStepDef['markerStyle'] | null = null;
  private hasTarget = false;

  constructor(scene: THREE.Scene) {
    this.group.name = 'StoryWorldVisuals';

    // Ground/horizontal pulsing ring
    const ringGeo = new THREE.RingGeometry(1.15, 1.45, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x5ef2df,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.ringMesh = new THREE.Mesh(ringGeo, ringMat);
    this.activeMarkerGroup.add(this.ringMesh);

    // Tall soft vertical beacon column (helps spot objective from across the valley)
    const pillarGeo = new THREE.CylinderGeometry(0.14, 0.42, 16, 12, 1, true);
    const pillarMat = new THREE.MeshBasicMaterial({
      color: 0x5ef2df,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.pillarMesh = new THREE.Mesh(pillarGeo, pillarMat);
    this.pillarMesh.position.y = 8.0;
    this.activeMarkerGroup.add(this.pillarMesh);

    // Floating crystalline core (scent orb / cairn crystal / relay core / milepost reflector)
    const coreGeo = new THREE.OctahedronGeometry(0.42, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x5ef2df,
      emissive: 0x5ef2df,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });
    this.coreMesh = new THREE.Mesh(coreGeo, coreMat);
    this.coreMesh.position.y = 1.2;
    this.activeMarkerGroup.add(this.coreMesh);

    // Corrupted basalt monolith for Stoneback smash objectives
    const monoGeo = new THREE.ConeGeometry(1.1, 3.6, 6);
    const monoMat = new THREE.MeshStandardMaterial({
      color: 0x3b3533,
      emissive: 0xff7b29,
      emissiveIntensity: 0.85,
      roughness: 0.85,
    });
    this.monolithMesh = new THREE.Mesh(monoGeo, monoMat);
    this.monolithMesh.position.y = 1.7;
    this.monolithMesh.visible = false;
    this.activeMarkerGroup.add(this.monolithMesh);

    // Courier trail gate posts (for Motorcycle checkpoints)
    const postMat = new THREE.MeshStandardMaterial({
      color: 0xe8c77b,
      emissive: 0xff8a5c,
      emissiveIntensity: 0.9,
      roughness: 0.4,
    });
    for (const sx of [-2.4, 2.4]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.2, 8), postMat);
      post.position.set(sx, 1.6, 0);
      this.gateArchGroup.add(post);
    }
    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.16, 0.16), postMat);
    crossbar.position.set(0, 3.15, 0);
    this.gateArchGroup.add(crossbar);
    this.gateArchGroup.visible = false;
    this.activeMarkerGroup.add(this.gateArchGroup);

    // Large glowing sky ring (for Falcon & Drone aerial objectives)
    const skyGeo = new THREE.TorusGeometry(3.4, 0.16, 10, 32);
    const skyMat = new THREE.MeshBasicMaterial({
      color: 0xf7d86e,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.skyRingMesh = new THREE.Mesh(skyGeo, skyMat);
    this.skyRingMesh.visible = false;
    this.activeMarkerGroup.add(this.skyRingMesh);

    this.activeMarkerGroup.visible = false;
    this.group.add(this.activeMarkerGroup);
    scene.add(this.group);
  }

  public update(
    dt: number,
    activeBody: BodySpecies,
    storyManager: StoryManager,
    getTerrainHeight: (x: number, z: number) => number
  ): void {
    this.time += dt;

    if (activeBody === 'echo') {
      this.activeMarkerGroup.visible = false;
      this.hasTarget = false;
      return;
    }

    const step = storyManager.getActiveStep(activeBody);
    if (!step) {
      this.activeMarkerGroup.visible = false;
      this.hasTarget = false;
      return;
    }

    const def = VESSEL_STORIES[activeBody];
    const worldPos = storyManager.getStepWorldPosition(step, getTerrainHeight);
    const groundY = getTerrainHeight(step.position.x, step.position.z);

    this.activeMarkerGroup.visible = true;
    this.hasTarget = true;

    const isAerial = step.markerStyle === 'skyring' || step.markerStyle === 'relay';
    if (isAerial) {
      this.activeMarkerGroup.position.copy(worldPos);
    } else {
      this.activeMarkerGroup.position.set(worldPos.x, groundY + 0.08, worldPos.z);
    }

    if (this.currentStyle !== step.markerStyle) {
      this.currentStyle = step.markerStyle;
      const accent = def.accentColor;
      (this.ringMesh.material as THREE.MeshBasicMaterial).color.setHex(accent);
      (this.pillarMesh.material as THREE.MeshBasicMaterial).color.setHex(accent);
      const coreMat = this.coreMesh.material as THREE.MeshStandardMaterial;
      coreMat.color.setHex(accent);
      coreMat.emissive.setHex(accent);
      (this.skyRingMesh.material as THREE.MeshBasicMaterial).color.setHex(accent);

      this.monolithMesh.visible = step.markerStyle === 'monolith';
      this.gateArchGroup.visible = step.markerStyle === 'gate';
      this.skyRingMesh.visible = isAerial;
      this.ringMesh.visible = !isAerial;
      this.pillarMesh.visible = !isAerial;
      this.coreMesh.visible = step.markerStyle !== 'monolith' && step.markerStyle !== 'gate';
    }

    // Gentle living animation
    const pulse = 0.85 + 0.18 * Math.sin(this.time * 3.4);
    this.ringMesh.scale.setScalar(pulse);
    this.coreMesh.rotation.y += dt * 1.8;
    this.coreMesh.position.y = (isAerial ? 0 : 1.35) + Math.sin(this.time * 2.8) * 0.22;

    if (this.skyRingMesh.visible) {
      this.skyRingMesh.rotation.y += dt * 0.65;
      this.skyRingMesh.scale.setScalar(0.94 + 0.08 * Math.sin(this.time * 2.6));
    }
    if (this.monolithMesh.visible) {
      (this.monolithMesh.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.65 + 0.4 * Math.sin(this.time * 3.2);
    }
  }

  public isShowingTarget(): boolean {
    return this.hasTarget;
  }
}
