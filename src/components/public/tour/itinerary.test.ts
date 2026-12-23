import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { MY_LAM_AMENITIES } from '../../../data/myLamFacts';
import { resolveRouteFromLocation } from '../../../services/routing';
import {
  breadcrumbs,
  destinations,
  findStop,
  overview,
  stopLink,
  stops,
  tour360Link,
} from './itinerary';

test('Every amenity has one visit reachable from the gate and a path back to the overview', () => {
  const [gate] = destinations(overview);
  assert.equal(gate.id, 'cong-vao');
  const visited = new Set<string>();
  const pending = [gate];
  const amenities: string[] = [];

  while (pending.length) {
    const stop = pending.pop()!;
    assert.ok(!visited.has(stop.id), 'Cyclic or duplicated stop: ' + stop.id);
    visited.add(stop.id);
    if (stop.amenity) amenities.push(stop.amenity.id);
    const path = breadcrumbs(stop);
    assert.equal(path[0], overview);
    assert.equal(path[1], gate);
    assert.equal(path.at(-1), stop);
    assert.equal(path.at(-2)?.id, stop.parent);
    pending.push(...destinations(stop));
  }
  assert.equal(visited.size, stops.length - 1);
  assert.deepEqual(amenities.sort(), MY_LAM_AMENITIES.map((item) => item.id).sort());
});

test('Each tour link resolves to one public stop with a local visual', () => {
  for (const stop of stops) {
    const hash = stopLink(stop);
    assert.equal(findStop(hash), stop);
    assert.equal(resolveRouteFromLocation('/', hash).view, 'public');
    assert.ok(existsSync('.' + stop.image), 'Missing tour image: ' + stop.image);
  }
  assert.equal(findStop('#tham-quan/unknown'), overview);
  assert.equal(findStop('#phan-khu'), overview);
  assert.equal(findStop('#tham-quan'), overview);
});

test('Shared Seiko Onsen links preserve the route through the resort', () => {
  const onsen = findStop('#tham-quan/seiko-onsen');
  assert.deepEqual(
    breadcrumbs(onsen).map((item) => item.id),
    ['toan-canh', 'cong-vao', 'vinpearl', 'seiko-onsen'],
  );
  assert.equal(onsen.amenity?.id, 'am-4');
});

test('The direct 360° entry stays on the public project page and is separate from the illustrations', () => {
  assert.equal(resolveRouteFromLocation('/', tour360Link).view, 'public');
  assert.equal(
    stops.some((stop) => stopLink(stop) === tour360Link),
    false,
  );
});
