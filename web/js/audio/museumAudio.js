import * as THREE from "three";

function setAudioParam(param, value, time) {
  if (!param) return;
  if (typeof param.setValueAtTime === "function") {
    param.setValueAtTime(value, time);
  } else {
    param.value = value;
  }
}

function cleanSpeechText(text) {
  return String(text || "")
    .replace(/◈/g, "")
    .replace(/^Patron:\s*/i, "")
    .replace(/["“”]/g, "")
    .trim();
}

export class MuseumAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.murmurGain = null;
    this.reverbNode = null;
    this.voiceBusGain = null;
    this.voiceReverbSend = null;
    this.noiseBuffer = null;

    this.muted = false;
    this.voiceEnabled = true;
    this.initialized = false;
    this.targetMurmur = 0.04;

    this.manifest = null;
    this.manifestLoaded = false;
    this.bufferCache = new Map();
    this.inFlightLoads = new Map();

    this.activeDocentVoice = null;
    this.activeOneShotVoice = null;
    this._docentPlayToken = 0;
    this._oneShotPlayToken = 0;

    this.isGuideSpeaking = false;
    this.totalClipsPlayed = 0;
    this.onSpeakingStateChanged = null;

    this._tmpFwd = new THREE.Vector3();
    this._tmpUp = new THREE.Vector3();
    this._systemVoices = [];
    this._guideUtterance = null;

    this.manifestPromise = this.loadManifest();
    this._warmSystemVoices();
  }

  _warmSystemVoices() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const refresh = () => {
      try {
        this._systemVoices = window.speechSynthesis.getVoices() || [];
      } catch (_) {}
    };
    refresh();
    window.speechSynthesis.addEventListener?.("voiceschanged", refresh);
  }

  async loadManifest() {
    try {
      const res = await fetch("./assets/audio/manifest.json?v=12", { cache: "no-store" });
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.clips) {
        this.manifest = data;
        this.manifestLoaded = true;
        return data;
      }
    } catch (_) {
      // Graceful fallback when manifest is absent
    }
    return null;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.72;
    this.masterGain.connect(this.ctx.destination);

    // 1. Synthesize 2.3s stereo airy gallery room impulse response
    const irLen = Math.floor(this.ctx.sampleRate * 2.3);
    const irBuf = this.ctx.createBuffer(2, irLen, this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = irBuf.getChannelData(ch);
      for (let i = 0; i < irLen; i++) {
        const decay = Math.pow(1 - i / irLen, 2.4);
        data[i] = (Math.random() * 2 - 1) * decay * 0.45;
      }
    }
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = irBuf;
    const reverbGain = this.ctx.createGain();
    reverbGain.gain.value = 0.45;
    this.reverbNode.connect(reverbGain);
    reverbGain.connect(this.masterGain);

    // 2. Shared 4-second pink-ish noise buffer
    const nLen = this.ctx.sampleRate * 4;
    this.noiseBuffer = this.ctx.createBuffer(1, nLen, this.ctx.sampleRate);
    const nData = this.noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < nLen; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      nData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }

    // 3. Subtle gallery room-tone air ambience
    const roomSrc = this.ctx.createBufferSource();
    roomSrc.buffer = this.noiseBuffer;
    roomSrc.loop = true;
    const roomFilter = this.ctx.createBiquadFilter();
    roomFilter.type = "lowpass";
    roomFilter.frequency.value = 230;
    const roomGain = this.ctx.createGain();
    roomGain.gain.value = 0.08;
    roomSrc.connect(roomFilter);
    roomFilter.connect(roomGain);
    roomGain.connect(this.masterGain);
    roomSrc.start();

    // 4. Hushed weekend crowd murmur voices routed through gallery reverb
    this.murmurGain = this.ctx.createGain();
    this.murmurGain.gain.value = 0.04;
    this.murmurGain.connect(this.reverbNode);
    this.murmurGain.connect(this.masterGain);

    const formantFreqs = [210, 330, 470, 610];
    const lfoRates = [0.13, 0.21, 0.29, 0.37];
    formantFreqs.forEach((freq, idx) => {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      src.playbackRate.value = 0.92 + idx * 0.05;

      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = freq;
      bp.Q.value = 3.2;

      const voiceGain = this.ctx.createGain();
      voiceGain.gain.value = 0.22;

      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = lfoRates[idx];
      const lfoDepth = this.ctx.createGain();
      lfoDepth.gain.value = 0.12;
      lfo.connect(lfoDepth);
      lfoDepth.connect(voiceGain.gain);

      src.connect(bp);
      bp.connect(voiceGain);
      voiceGain.connect(this.murmurGain);

      src.start(0, idx * 0.8);
      lfo.start();
    });

    // 5. Spatial 3D Voice Bus (dry path + subtle gallery reverb send)
    this.voiceBusGain = this.ctx.createGain();
    this.voiceBusGain.gain.value = this.voiceEnabled ? 1.0 : 0.0;
    this.voiceBusGain.connect(this.masterGain);

    this.voiceReverbSend = this.ctx.createGain();
    this.voiceReverbSend.gain.value = 0.30;
    this.voiceBusGain.connect(this.voiceReverbSend);
    this.voiceReverbSend.connect(this.reverbNode);

    this.initialized = true;
  }

  _emitSpeakingState() {
    if (this.onSpeakingStateChanged) {
      this.onSpeakingStateChanged(Boolean(this.activeDocentVoice), Boolean(this.isGuideSpeaking));
    }
  }

  updateListener(camera) {
    if (!this.initialized || !this.ctx || !this.ctx.listener || !camera) return;
    const listener = this.ctx.listener;
    const now = this.ctx.currentTime;
    const pos = camera.position;
    const fwd = camera.getWorldDirection(this._tmpFwd);
    const up = this._tmpUp.set(0, 1, 0).applyQuaternion(camera.quaternion);

    if (listener.positionX) {
      setAudioParam(listener.positionX, pos.x, now);
      setAudioParam(listener.positionY, pos.y, now);
      setAudioParam(listener.positionZ, pos.z, now);
      setAudioParam(listener.forwardX, fwd.x, now);
      setAudioParam(listener.forwardY, fwd.y, now);
      setAudioParam(listener.forwardZ, fwd.z, now);
      setAudioParam(listener.upX, up.x, now);
      setAudioParam(listener.upY, up.y, now);
      setAudioParam(listener.upZ, up.z, now);
    } else if (typeof listener.setPosition === "function") {
      listener.setPosition(pos.x, pos.y, pos.z);
      listener.setOrientation(fwd.x, fwd.y, fwd.z, up.x, up.y, up.z);
    }
  }

  _setPannerPose(panner, x, y, z, yaw = null) {
    if (!panner || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (panner.positionX) {
      setAudioParam(panner.positionX, x, now);
      setAudioParam(panner.positionY, y, now);
      setAudioParam(panner.positionZ, z, now);
      if (yaw !== null && panner.orientationX) {
        setAudioParam(panner.orientationX, Math.sin(yaw), now);
        setAudioParam(panner.orientationY, 0, now);
        setAudioParam(panner.orientationZ, Math.cos(yaw), now);
      }
    } else if (typeof panner.setPosition === "function") {
      panner.setPosition(x, y, z);
      if (yaw !== null && typeof panner.setOrientation === "function") {
        panner.setOrientation(Math.sin(yaw), 0, Math.cos(yaw));
      }
    }
  }

  createSpatialPanner(x, y, z, yaw = null) {
    const panner = this.ctx.createPanner();
    panner.panningModel = "HRTF";
    panner.distanceModel = "inverse";
    panner.refDistance = 2.4;
    panner.maxDistance = 18.0;
    panner.rolloffFactor = 1.25;
    panner.coneInnerAngle = 200;
    panner.coneOuterAngle = 320;
    panner.coneOuterGain = 0.65;
    this._setPannerPose(panner, x, y, z, yaw);
    return panner;
  }

  getClipDuration(clipKey, fallbackSec = 8.2) {
    return this.manifest?.clips?.[clipKey]?.duration ?? fallbackSec;
  }

  async loadClipBuffer(clipKey) {
    if (!clipKey || !this.ctx) return null;
    if (!this.manifestLoaded) {
      await this.manifestPromise;
    }
    if (this.bufferCache.has(clipKey)) {
      return this.bufferCache.get(clipKey);
    }
    if (this.inFlightLoads.has(clipKey)) {
      return this.inFlightLoads.get(clipKey);
    }

    const entry = this.manifest?.clips?.[clipKey];
    if (!entry?.url) return null;

    const promise = (async () => {
      try {
        const res = await fetch(entry.url);
        if (!res.ok) return null;
        const arrBuf = await res.arrayBuffer();
        if (!this.ctx) return null;
        const audioBuf = await this.ctx.decodeAudioData(arrBuf);
        this.bufferCache.set(clipKey, audioBuf);
        return audioBuf;
      } catch (_) {
        return null;
      } finally {
        this.inFlightLoads.delete(clipKey);
      }
    })();

    this.inFlightLoads.set(clipKey, promise);
    return promise;
  }

  prefetchClip(clipKey) {
    if (this.initialized && this.voiceEnabled && clipKey && !this.bufferCache.has(clipKey)) {
      this.loadClipBuffer(clipKey).catch(() => {});
    }
  }

  _setDocentDuck(ducked) {
    if (!this.activeDocentVoice || !this.ctx) return;
    const target = ducked ? 0.18 : 1.0;
    try {
      this.activeDocentVoice.gain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    } catch (_) {}
  }

  _stopActiveDocentNode(fadeSec = 0.18) {
    const active = this.activeDocentVoice;
    if (!active || !this.ctx) {
      this.activeDocentVoice = null;
      return;
    }
    this.activeDocentVoice = null;

    const now = this.ctx.currentTime;
    try {
      active.gain.gain.cancelScheduledValues(now);
      active.gain.gain.setValueAtTime(Math.max(0.0001, active.gain.gain.value), now);
      active.gain.gain.linearRampToValueAtTime(0.0001, now + Math.max(0.02, fadeSec));
      active.source.stop(now + Math.max(0.03, fadeSec) + 0.02);
    } catch (_) {
      try {
        active.source.stop();
      } catch (_) {}
    }
    this._emitSpeakingState();
  }

  stopDocentVoice(fadeSec = 0.18) {
    this._docentPlayToken += 1;
    this._stopActiveDocentNode(fadeSec);
  }

  _stopActiveOneShotNode(fadeSec = 0.12) {
    const active = this.activeOneShotVoice;
    if (!active || !this.ctx) {
      this.activeOneShotVoice = null;
      return;
    }
    this.activeOneShotVoice = null;

    const now = this.ctx.currentTime;
    try {
      active.gain.gain.cancelScheduledValues(now);
      active.gain.gain.setValueAtTime(Math.max(0.0001, active.gain.gain.value), now);
      active.gain.gain.linearRampToValueAtTime(0.0001, now + Math.max(0.02, fadeSec));
      active.source.stop(now + Math.max(0.03, fadeSec) + 0.02);
    } catch (_) {
      try {
        active.source.stop();
      } catch (_) {}
    }
    this._setDocentDuck(this.isGuideSpeaking);
  }

  stopOneShotVoice(fadeSec = 0.12) {
    this._oneShotPlayToken += 1;
    this._stopActiveOneShotNode(fadeSec);
  }

  async playDocentClip(clipKey, pos, yaw = 0, fallbackText = "", voiceHint = "female-us") {
    if (!this.voiceEnabled || this.muted || !this.initialized || !this.ctx) return false;
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    const token = ++this._docentPlayToken;
    this._stopActiveDocentNode(0.16);

    const buf = await this.loadClipBuffer(clipKey);
    if (token !== this._docentPlayToken || !this.voiceEnabled || this.muted || !this.ctx) {
      return false;
    }

    if (!buf) {
      this.speakLiveFallback(fallbackText, voiceHint);
      return false;
    }

    if (!this.isGuideSpeaking && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }

    const now = this.ctx.currentTime;
    const source = this.ctx.createBufferSource();
    source.buffer = buf;

    const gain = this.ctx.createGain();
    const targetGain = this.activeOneShotVoice || this.isGuideSpeaking ? 0.18 : 1.0;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetGain, now + 0.04);

    const panner = this.createSpatialPanner(pos.x, pos.y ?? 1.56, pos.z, yaw);
    source.connect(gain);
    gain.connect(panner);
    panner.connect(this.voiceBusGain);

    const entry = {
      clipKey,
      source,
      gain,
      panner,
      startedAt: now,
      duration: buf.duration,
    };
    this.activeDocentVoice = entry;
    this.totalClipsPlayed += 1;

    source.onended = () => {
      try {
        source.disconnect();
        gain.disconnect();
        panner.disconnect();
      } catch (_) {}
      if (this.activeDocentVoice === entry) {
        this.activeDocentVoice = null;
        this._emitSpeakingState();
      }
    };

    source.start(now);
    this._emitSpeakingState();
    return true;
  }

  updateDocentVoicePosition(x, y, z, yaw = null) {
    if (!this.activeDocentVoice?.panner) return;
    this._setPannerPose(this.activeDocentVoice.panner, x, y ?? 1.56, z, yaw);
  }

  async playOneShotClip(clipKey, pos, fallbackText = "", voiceHint = "female-us") {
    if (!this.voiceEnabled || this.muted || !this.initialized || !this.ctx) return false;
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    const token = ++this._oneShotPlayToken;
    this._stopActiveOneShotNode(0.10);
    this._setDocentDuck(true);

    const buf = await this.loadClipBuffer(clipKey);
    if (token !== this._oneShotPlayToken || !this.voiceEnabled || this.muted || !this.ctx) {
      if (!this.activeOneShotVoice) {
        this._setDocentDuck(this.isGuideSpeaking);
      }
      return false;
    }

    if (!buf) {
      this._setDocentDuck(this.isGuideSpeaking);
      this.speakLiveFallback(fallbackText, voiceHint);
      return false;
    }

    const now = this.ctx.currentTime;
    const source = this.ctx.createBufferSource();
    source.buffer = buf;

    const gain = this.ctx.createGain();
    const targetGain = this.isGuideSpeaking ? 0.25 : 1.05;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetGain, now + 0.03);

    const panner = this.createSpatialPanner(pos.x, pos.y ?? 1.56, pos.z, null);
    source.connect(gain);
    gain.connect(panner);
    panner.connect(this.voiceBusGain);

    const entry = {
      clipKey,
      source,
      gain,
      panner,
      startedAt: now,
      duration: buf.duration,
    };
    this.activeOneShotVoice = entry;
    this.totalClipsPlayed += 1;

    source.onended = () => {
      try {
        source.disconnect();
        gain.disconnect();
        panner.disconnect();
      } catch (_) {}
      if (this.activeOneShotVoice === entry) {
        this.activeOneShotVoice = null;
        this._setDocentDuck(this.isGuideSpeaking);
      }
    };

    source.start(now);
    return true;
  }

  updateOneShotVoicePosition(x, y, z) {
    if (!this.activeOneShotVoice?.panner) return;
    this._setPannerPose(this.activeOneShotVoice.panner, x, y ?? 1.56, z, null);
  }

  pickBestSystemVoice(hint = "female-us") {
    if (typeof window === "undefined" || !window.speechSynthesis) return null;
    let voices = this._systemVoices;
    if (!voices || voices.length === 0) {
      try {
        voices = window.speechSynthesis.getVoices() || [];
        this._systemVoices = voices;
      } catch (_) {
        return null;
      }
    }
    if (!voices || voices.length === 0) return null;

    const enVoices = voices.filter((v) => String(v.lang || "").toLowerCase().startsWith("en"));
    const pool = enVoices.length > 0 ? enVoices : voices;
    const wantGb = hint.endsWith("gb");
    const wantMale = hint.startsWith("male");

    const femaleNames = ["google uk english female", "google us english", "zoe", "samantha", "karen", "serena", "kate", "victoria", "fiona", "tessa", "moira", "ava"];
    const maleNames = ["google uk english male", "daniel", "oliver", "alex", "tom", "arthur", "lee", "malcolm"];

    let best = pool[0];
    let bestScore = -1e9;

    for (const v of pool) {
      const name = String(v.name || "").toLowerCase();
      const lang = String(v.lang || "").toLowerCase();
      let score = 0;

      if (name.includes("google")) score += 45;
      if (name.includes("premium") || name.includes("enhanced") || name.includes("natural") || name.includes("siri")) score += 35;
      if (wantGb && (lang.includes("gb") || name.includes("uk"))) score += 28;
      if (!wantGb && (lang.includes("us") || name.includes("us"))) score += 24;

      if (wantMale && maleNames.some((m) => name.includes(m))) score += 26;
      if (!wantMale && femaleNames.some((f) => name.includes(f))) score += 26;

      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    }
    return best;
  }

  speakLiveFallback(text, hint = "female-us") {
    if (!this.voiceEnabled || this.muted || typeof window === "undefined" || !window.speechSynthesis) return;
    const clean = cleanSpeechText(text);
    if (!clean) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      const voice = this.pickBestSystemVoice(hint);
      if (voice) utter.voice = voice;
      utter.rate = 0.96;
      utter.pitch = hint.startsWith("male") ? 0.95 : 1.02;
      utter.volume = 0.8;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Ignore in restricted environments
    }
  }

  toggleInspectGuide(artwork) {
    if (this.isGuideSpeaking) {
      this.stopInspectGuide();
      return false;
    }
    if (this.muted || !artwork || typeof window === "undefined" || !window.speechSynthesis) {
      return false;
    }

    const parts = [artwork.title || "Untitled"];
    if (artwork.artist) parts[0] += `, by ${artwork.artist}`;
    if (artwork.date) parts.push(`${artwork.date}.`);
    if (artwork.description) parts.push(artwork.description);
    const narration = cleanSpeechText(parts.join(" "));
    if (!narration) return false;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(narration);
      const voice = this.pickBestSystemVoice("female-gb");
      if (voice) utter.voice = voice;
      utter.rate = 0.96;
      utter.pitch = 1.0;
      utter.volume = 0.88;

      this._guideUtterance = utter;
      this.isGuideSpeaking = true;
      this._setDocentDuck(true);
      this._emitSpeakingState();

      const finish = () => {
        if (this._guideUtterance !== utter) return;
        this._guideUtterance = null;
        this.isGuideSpeaking = false;
        this._setDocentDuck(Boolean(this.activeOneShotVoice));
        this._emitSpeakingState();
      };
      utter.onend = finish;
      utter.onerror = finish;
      window.speechSynthesis.speak(utter);
      return true;
    } catch (_) {
      this.isGuideSpeaking = false;
      this._emitSpeakingState();
      return false;
    }
  }

  stopInspectGuide() {
    const wasSpeaking = this.isGuideSpeaking;
    this._guideUtterance = null;
    this.isGuideSpeaking = false;
    if (typeof window !== "undefined" && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    if (wasSpeaking) {
      this._setDocentDuck(Boolean(this.activeOneShotVoice));
      this._emitSpeakingState();
    }
  }

  updateCrowdDensity(nearbyVisitorCount) {
    if (!this.initialized || !this.murmurGain || !this.ctx) return;
    // Scale hushed murmur smoothly between 0.018 (quiet) and 0.13 (lively crowd)
    const densityNorm = Math.min(1, nearbyVisitorCount / 18);
    this.targetMurmur = 0.018 + densityNorm * 0.11;
    this.murmurGain.gain.setTargetAtTime(this.targetMurmur, this.ctx.currentTime, 0.5);
  }

  triggerFootstep(floorType = "oak") {
    if (!this.initialized || this.muted || !this.ctx || this.ctx.state !== "running") return;

    const now = this.ctx.currentTime;

    // Soft sole scuff noise
    const isWood = floorType === "oak" || floorType === "parquet";
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = isWood ? 420 : 680;
    bp.Q.value = 1.6;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(isWood ? 0.045 : 0.038, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.masterGain);
    env.connect(this.reverbNode);
    src.start(now, Math.random() * 2.5, 0.11);

    // Subtle low wood / stone resonance thud
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(isWood ? 96 : 138, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.065);

    const oscGain = this.ctx.createGain();
    oscGain.gain.setValueAtTime(isWood ? 0.045 : 0.025, now);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    osc.connect(oscGain);
    oscGain.connect(this.masterGain);
    oscGain.connect(this.reverbNode);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.05);
    }
    if (this.muted) {
      this.stopDocentVoice(0.10);
      this.stopOneShotVoice(0.08);
      this.stopInspectGuide();
    }
    return this.muted;
  }

  toggleVoiceNarration() {
    this.voiceEnabled = !this.voiceEnabled;
    if (this.voiceBusGain && this.ctx) {
      this.voiceBusGain.gain.setTargetAtTime(this.voiceEnabled ? 1.0 : 0.0, this.ctx.currentTime, 0.05);
    }
    if (!this.voiceEnabled) {
      this.stopDocentVoice(0.12);
      this.stopOneShotVoice(0.08);
      if (!this.isGuideSpeaking && typeof window !== "undefined" && window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {}
      }
    }
    return this.voiceEnabled;
  }

  playCue() {
    if (!this.initialized || this.muted || !this.ctx || this.ctx.state !== "running") return;

    const now = this.ctx.currentTime;
    const freqs = [440, 659.25];

    freqs.forEach((freq, idx) => {
      const start = now + idx * 0.11;
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(0.032, start + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);

      osc.connect(env);
      env.connect(this.masterGain);
      env.connect(this.reverbNode);
      osc.start(start);
      osc.stop(start + 0.48);
    });
  }

  getAudioState() {
    return {
      initialized: this.initialized,
      ctxState: this.ctx?.state || "none",
      muted: this.muted,
      voiceEnabled: this.voiceEnabled,
      manifestLoaded: this.manifestLoaded,
      manifestClipCount: Object.keys(this.manifest?.clips || {}).length,
      cachedBuffers: this.bufferCache.size,
      activeDocentClip: this.activeDocentVoice?.clipKey || null,
      activeOneShotClip: this.activeOneShotVoice?.clipKey || null,
      isDocentSpeaking: Boolean(this.activeDocentVoice),
      isGuideSpeaking: this.isGuideSpeaking,
      totalClipsPlayed: this.totalClipsPlayed,
    };
  }
}
