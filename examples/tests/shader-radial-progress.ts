/*
 * Copyright 2026 Comcast Cable Communications Management, LLC
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ExampleSettings } from '../common/ExampleSettings.js';
import elevatorPng from '../assets/elevator.png';

export async function automation(settings: ExampleSettings) {
  await test(settings);
  await settings.snapshot();
}

export default async function test({ renderer, testRoot }: ExampleSettings) {
  const cases = [
    { progress: 0, backgroundColor: 0x303030ff },
    { progress: 0.25, backgroundColor: 0x303030ff },
    { progress: 0.5, backgroundColor: 0x303030ff },
    { progress: 1, backgroundColor: 0x303030ff },
    { progress: 0, rounded: true, backgroundColor: 0x309930ff },
    { progress: 0.25, rounded: true, backgroundColor: 0x309930ff },
    { progress: 0.5, rounded: true, backgroundColor: 0x309930ff },
    { progress: 1, rounded: true, backgroundColor: 0x309930ff },
    {
      offset: Math.PI * 0.5,
      range: Math.PI,
      progress: 0.75,
      backgroundColor: 0x303030ff,
    },
    { radius: 0.7, width: 5, rounded: true, backgroundColor: 0x303030ff },
    { color: 0xff804080, rounded: true, backgroundColor: 0x303030ff },
    {
      offset: -Math.PI * 0.5,
      progress: 0.75,
      rounded: true,
      backgroundColor: 0x303030ff,
    },
  ];

  for (let i = 0; i < cases.length; i++) {
    renderer.createNode({
      x: 40 + (i % 4) * 300,
      y: 40 + Math.floor(i / 4) * 300,
      w: 240,
      h: 240,
      color: 0x00000000,
      shader: renderer.createShader('RadialProgress', cases[i]),
      parent: testRoot,
    });
  }

  renderer.createNode({
    x: 1280,
    y: 40,
    w: 200,
    h: 300,
    src: elevatorPng,
    shader: renderer.createShader('RadialProgress', {
      progress: 0.75,
      rounded: true,
      color: 0x00ffffff,
    }),
    parent: testRoot,
  });
}
