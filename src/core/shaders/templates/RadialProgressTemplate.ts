/*
 * Copyright 2023 Comcast Cable Communications Management, LLC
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

import type { CoreShaderType } from '../../renderers/CoreShaderNode.js';

export interface RadialProgressProps {
  /**
   * Width of the border in pixels
   *
   * @default 10
   */
  width: number;
  /**
   * progress from 0 to 1 in floats
   *
   * @default 0.5;
   */
  progress: number;
  /**
   * offset where the radial progress starts drawing.
   *
   * @default 0;
   */
  offset: number;
  /**
   * maximum range of the radial progress in radians
   *
   * @default Math.PI * 2
   */
  range: number;
  /**
   * rounded ends of the progress bar;
   *
   * @default false
   */
  rounded: boolean;
  /**
   * radius from center to outer edge from 0 to 1 in floats;
   *
   * @default 1
   */
  radius: number;
  /**
   * Color of the border in 0xRRGGBBAA
   *
   * @default 0xffffffff
   */
  color: number;
  /**
   * Background color of the radial progress in 0xRRGGBBAA
   *
   * @default 0x00000000
   */
  backgroundColor: number;
}

export const RadialProgressTemplate: CoreShaderType<RadialProgressProps> = {
  props: {
    width: 10,
    progress: 0.5,
    offset: 0,
    range: Math.PI * 2,
    rounded: false,
    radius: 1,
    color: 0xffffffff,
    backgroundColor: 0x00000000,
  },
};
