// Town ground field: the heights partners stand on in the main plaza (pure data, no WebGL).
import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { bakeGroundField } from '../src/engine/scenes/town/ground';

describe('town ground field', () => {
  const G = 0.205;
  // a 1 x 1 deck 0.012 above the floor at the origin, a 0.03 kerb strip, and a tall box top (an obstacle)
  const box = (w: number, h: number, d: number, x: number, y: number, z: number) => new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed();
  const field = bakeGroundField([box(1, 0.06, 1, 0, G + 0.012 - 0.03, 0), box(0.2, 0.03, 2, 2, G + 0.015, 0), box(1, 0.4, 1, -3, G + 0.2, 0)], { floor: G, radius: 5 });

  it('reads the floor where nothing is raised', () => {
    expect(field.heightAt(1, 3)).toBeCloseTo(G, 6);
    expect(field.heightAt(-4.9, 4.9)).toBeCloseTo(G, 6);
  });
  it('reads raised walkable tops', () => {
    expect(field.heightAt(0, 0)).toBeCloseTo(G + 0.012, 4);
    expect(field.heightAt(0.3, -0.3)).toBeCloseTo(G + 0.012, 4);
    expect(field.heightAt(2, 0.5)).toBeCloseTo(G + 0.03, 4);
  });
  it('ignores tops taller than a step (obstacles)', () => {
    expect(field.heightAt(-3, 0)).toBeCloseTo(G, 6);
  });
  it('keeps a kerb edge crisp (a partner on the edge stands on the kerb)', () => {
    expect(field.heightAt(2.09, 0)).toBeCloseTo(G + 0.03, 3);
  });
});
