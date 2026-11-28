// Central, data-driven gameplay configuration.
// Every number here is a DEVELOPMENT DEFAULT, not a measured reference value.

export const CONFIG = {
  sim: {
    fixedDt: 1 / 120, // physics + obstacles run at a fixed rate, independent of render FPS
    maxSubSteps: 12,
  },

  player: {
    walkSpeed: 4.6,
    sprintSpeed: 6.9,
    accel: 70,
    airAccel: 18,
    friction: 14,
    jumpHeight: 1.3,
    gravity: 26,
    radius: 0.32,
    height: 1.75,
    eyeHeight: 1.58,
    maxSlopeDeg: 36,
    coyoteTime: 0.12,
    jumpBuffer: 0.14,
    staminaMax: 3.2,
    staminaRegen: 0.9,
    staminaMinToSprint: 0.6,
    swimSpeed: 2.1,
    swimDepth: 1.25, // feet below the surface while treading water
    climbMaxRise: 2.9, // max rise from swimming feet to a ledge top
    climbDuration: 0.5,
    maxInheritSpeed: 9,
    fallKillY: -8,
  },

  camera: {
    fov: 75,
    sensitivity: 1.0,
    thirdPersonDistance: 4.2,
    thirdPersonHeight: 0.35,
    switchTime: 0.3,
    pitchLimitDeg: 85,
  },

  water: {
    level: 0,
    entryDepth: 0.3, // feet this far below the surface = in the water
    rippleSlots: 32,
  },

  // Noise intensities (0..1). Hearing range = monster.hearingRadius * intensity * (inWater ? 1 : dryFactor)
  noise: {
    dryFactor: 0.55,
    playerSplash: 1.0,
    swim: 0.5,
    tread: 0.22,
    sprintStep: 0.32,
    wetStep: 0.35,
    hardLanding: 0.4,
    pebble: 0.45,
    can: 0.85,
    canClatter: 0.5,
    flareSplash: 0.4,
    priority: {
      playerSplash: 3, swim: 3, tread: 2, wetStep: 2, can: 2, flareSplash: 1,
      pebble: 1, canClatter: 1, sprintStep: 1, hardLanding: 1,
    },
    priorityDecayPerSec: 0.5,
  },

  monster: {
    patrolSpeed: 2.0,
    investigateSpeed: 4.0,
    approachSpeed: 6.0,
    turnRate: 3.2,
    hearingRadius: 38,
    reactionDelay: 0.65,
    searchDuration: 4.5,
    searchRadius: 2.6,
    senseRadius: 3.0, // close-range vibration sense (only when alerted / player low)
    attackRange: 2.7,
    grabMaxHeightAboveWater: 2.0,
    attackPrepTime: 0.8,
    stunDuration: 6,
    stunImmunity: 10,
    recoveryTime: 1.6,
    idleTime: 3.5,
    roomMargin: 1.4,
  },

  items: {
    pebble: { start: 6, max: 12, cooldown: 0.45, speed: 14, skips: 3, skipInterval: 0.26 },
    can: { start: 2, max: 4, cooldown: 0.8, speed: 12.5, floatTime: 6 },
    flare: { start: 1, max: 3, cooldown: 1.0, speed: 11, burnTime: 10, stunRadius: 7.5 },
    flashlight: {},
    throwGravity: 20,
  },

  difficulty: {
    easy: {
      label: 'Easy',
      obstacleSpeed: 0.8,
      warnMult: 1.4,
      sinkMult: 0.65,
      tiltMult: 0.65,
      hearingMult: 0.75,
      monsterSpeedMult: 0.8,
      senseMult: 0.75,
      previewMult: 1.45,
      rewardMult: 0.6,
      extraPlatforms: true,
    },
    normal: {
      label: 'Normal',
      obstacleSpeed: 1.0,
      warnMult: 1.0,
      sinkMult: 1.0,
      tiltMult: 1.0,
      hearingMult: 1.0,
      monsterSpeedMult: 1.0,
      senseMult: 1.0,
      previewMult: 1.0,
      rewardMult: 1.0,
      extraPlatforms: false,
    },
  },

  rewards: {
    perRoom: 10,
    dryRoomBonus: 5, // room cleared without touching the water
    escapeBonus: 50,
    parTimeSec: 600,
    timeBonusPerSec: 0.1,
  },
};

export const DEFAULT_SETTINGS = {
  sensitivity: 1.0,
  fov: 75,
  invertY: false,
  cameraMode: 'first', // 'first' | 'third'
  master: 0.8,
  sfx: 1.0,
  ambience: 0.8,
  music: 0.6,
  quality: 'medium', // 'low' | 'medium' | 'high'
};
