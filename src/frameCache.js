/**
 * Priority-driven, memory-aware frame preloader and decoder optimized for 720p frames.
 * - Loads and decodes frame 0 first before opening background workers
 * - Caches all compressed blobs (4.17 MB total) and bounds decoded ImageBitmaps safely on mobile
 */
export class FrameCache {
  constructor(urls, { onFrameReady } = {}) {
    this.urls = urls;
    this.total = urls.length;
    this.onFrameReady = onFrameReady || (() => {});

    this.isLowMemory =
      (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4) ||
      (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);

    this.supportsBitmap = typeof window.createImageBitmap === 'function';

    // Each 1280x720 decoded RGBA bitmap is ~3.68 MB; keep all decoded on desktop and 60 around focus on mobile.
    this.maxDecoded = Math.min(this.total, this.isLowMemory ? 6 : 10);
    this.decodeRadius = Math.floor((this.maxDecoded - 1) / 2);
    this.maxBlobs = Math.min(this.total, 40);
    this.concurrency = this.isLowMemory ? 2 : 3;

    this.blobs = new Map();
    this.decoded = new Map();
    this.inFlight = new Set();
    this.retries = new Map();
    this.failed = new Set();

    this.focusIndex = 0;
    this.activeWorkers = 0;
    this.destroyed = false;

    this.anchors = this.#buildAnchorIndices();
  }

  #buildAnchorIndices() {
    if (this.total <= 1) return [0];
    const anchors = new Set([0, this.total - 1]);
    const step = Math.max(1, Math.floor(this.total / 12));
    for (let i = step; i < this.total - 1; i += step) {
      anchors.add(i);
    }
    return Array.from(anchors);
  }

  start(initialIndex = 0) {
    if (this.total === 0) return;
    this.focusIndex = this.#clamp(initialIndex);

    // Load initial frame solo first so first paint isn't delayed by background connections.
    this.#loadAndDecode(this.focusIndex).finally(() => {
      if (!this.destroyed) {
        this.#pumpQueue();
      }
    });
  }

  setFocusIndex(index) {
    const clamped = this.#clamp(index);
    if (clamped === this.focusIndex) return;
    this.focusIndex = clamped;

    if (!this.decoded.has(clamped) && !this.inFlight.has(clamped)) {
      this.#pumpQueue();
    }
  }

  getBestDrawable(targetIndex) {
    const idx = this.#clamp(targetIndex);

    if (this.decoded.has(idx)) {
      const frame = this.decoded.get(idx);
      this.decoded.delete(idx);
      this.decoded.set(idx, frame);
      return { frame, index: idx, exact: true };
    }

    if (!this.inFlight.has(idx) && !this.failed.has(idx)) {
      this.#loadAndDecode(idx);
    }

    for (let offset = 1; offset < this.total; offset++) {
      const forward = idx + offset;
      if (forward < this.total && this.decoded.has(forward)) {
        return { frame: this.decoded.get(forward), index: forward, exact: false };
      }
      const backward = idx - offset;
      if (backward >= 0 && this.decoded.has(backward)) {
        return { frame: this.decoded.get(backward), index: backward, exact: false };
      }
    }

    return null;
  }

  destroy() {
    this.destroyed = true;
    for (const frame of this.decoded.values()) {
      if (frame && typeof frame.close === 'function') {
        frame.close();
      }
    }
    this.decoded.clear();
    this.blobs.clear();
    this.inFlight.clear();
  }

  #clamp(index) {
    return Math.max(0, Math.min(this.total - 1, Math.round(index)));
  }

  #pickNextIndex() {
    // 1. Prioritize frames closest to the active playhead within the decode window.
    for (let offset = 0; offset <= this.decodeRadius; offset++) {
      const right = this.focusIndex + offset;
      if (right < this.total && this.#needsWork(right)) return right;

      const left = this.focusIndex - offset;
      if (left >= 0 && this.#needsWork(left)) return left;
    }

    // 2. Seed sparse anchor frames so rapid scrollbar jumps always have nearby frames ready.
    for (const anchor of this.anchors) {
      if (!this.blobs.has(anchor) && !this.inFlight.has(anchor) && !this.failed.has(anchor)) {
        return anchor;
      }
    }

    // 3. Prefetch remaining compressed Blobs within the blob budget.
    if (this.blobs.size < this.maxBlobs) {
      for (let offset = this.decodeRadius + 1; offset < this.total; offset++) {
        const right = this.focusIndex + offset;
        if (right < this.total && !this.blobs.has(right) && !this.inFlight.has(right) && !this.failed.has(right)) {
          return right;
        }
        const left = this.focusIndex - offset;
        if (left >= 0 && !this.blobs.has(left) && !this.inFlight.has(left) && !this.failed.has(left)) {
          return left;
        }
      }
    }

    return -1;
  }

  #needsWork(index) {
    return !this.decoded.has(index) && !this.inFlight.has(index) && !this.failed.has(index);
  }

  #pumpQueue() {
    if (this.destroyed) return;

    while (this.activeWorkers < this.concurrency) {
      const next = this.#pickNextIndex();
      if (next === -1) break;

      this.activeWorkers++;
      this.#loadAndDecode(next).finally(() => {
        this.activeWorkers--;
        if (!this.destroyed) {
          this.#pumpQueue();
        }
      });
    }
  }

  async #loadAndDecode(index) {
    if (this.destroyed || this.decoded.has(index) || this.inFlight.has(index)) return;
    this.inFlight.add(index);

    try {
      let blob = this.blobs.get(index);
      if (!blob) {
        const res = await fetch(this.urls[index]);
        if (!res.ok) throw new Error(`HTTP ${res.status} loading frame ${index}`);
        blob = await res.blob();
        if (this.destroyed) return;
        this.#storeBlob(index, blob);
      }

      const distanceFromFocus = Math.abs(index - this.focusIndex);
      if (distanceFromFocus > this.decodeRadius) return;

      const drawable = await this.#decodeBlob(blob);
      if (this.destroyed) {
        if (drawable && typeof drawable.close === 'function') drawable.close();
        return;
      }

      this.#storeDecoded(index, drawable);
      this.onFrameReady(index);
    } catch (err) {
      const attempts = (this.retries.get(index) || 0) + 1;
      if (attempts <= 1 && !this.destroyed) {
        this.retries.set(index, attempts);
      } else {
        this.failed.add(index);
        console.warn(`Frame ${index} preload failed:`, err);
      }
    } finally {
      this.inFlight.delete(index);
    }
  }

  async #decodeBlob(blob) {
    if (this.supportsBitmap) {
      try {
        return await createImageBitmap(blob);
      } catch {
        this.supportsBitmap = false;
      }
    }

    const objectUrl = URL.createObjectURL(blob);
    try {
      const img = new Image();
      img.decoding = 'async';
      img.src = objectUrl;
      await img.decode();
      return img;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  #storeBlob(index, blob) {
    this.blobs.set(index, blob);
    while (this.blobs.size > this.maxBlobs) {
      const evictIndex = this.#findFurthestKey(this.blobs, index, true);
      if (evictIndex === -1) break;
      this.blobs.delete(evictIndex);
    }
  }

  #storeDecoded(index, drawable) {
    if (this.decoded.has(index)) {
      const prev = this.decoded.get(index);
      if (prev && prev !== drawable && typeof prev.close === 'function') {
        prev.close();
      }
      this.decoded.delete(index);
    }

    this.decoded.set(index, drawable);

    while (this.decoded.size > this.maxDecoded) {
      const evictIndex = this.#findFurthestKey(this.decoded, index, false);
      if (evictIndex === -1) break;
      const evicted = this.decoded.get(evictIndex);
      this.decoded.delete(evictIndex);
      if (evicted && typeof evicted.close === 'function') {
        evicted.close();
      }
    }
  }

  #findFurthestKey(map, protectedIndex, protectAnchors = false) {
    let furthestIndex = -1;
    let maxDistance = -1;

    for (const key of map.keys()) {
      if (key === protectedIndex || (protectAnchors && this.anchors.includes(key))) continue;
      const dist = Math.abs(key - this.focusIndex);
      if (dist > maxDistance) {
        maxDistance = dist;
        furthestIndex = key;
      }
    }
    return furthestIndex;
  }
}
