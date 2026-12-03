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

import {
  RadialProgressTemplate,
  type RadialProgressProps,
} from '../templates/RadialProgressTemplate.js';
import type { WebGlShaderType } from '../../renderers/webgl/WebGlShaderNode.js';

export const RadialProgress: WebGlShaderType<RadialProgressProps> = {
  props: RadialProgressTemplate.props,
  update(node) {
    const props = this.props!;
    const radius = props.radius * node.h * 0.5 - props.width;
    const sweep = Math.min(props.range * props.progress, Math.PI * 2);
    const backgroundSweep = Math.min(props.range, Math.PI * 2);
    const start = props.offset;
    const end = start + sweep;
    const backgroundEnd = start + backgroundSweep;
    this.uniform1f('u_radius', radius);
    this.uniform1f('u_width', props.width);
    this.uniform1f('u_sweep', sweep);
    this.uniform1f('u_backgroundSweep', backgroundSweep);
    this.uniform4f(
      'u_directions',
      Math.sin(start),
      -Math.cos(start),
      Math.sin(end),
      -Math.cos(end),
    );
    this.uniform2f(
      'u_backgroundDirection',
      Math.sin(backgroundEnd),
      -Math.cos(backgroundEnd),
    );
    this.uniform1f('u_rounded', props.rounded === true ? 1 : 0);
    this.uniform1f(
      'u_active',
      sweep > 0 && props.width > 0 && radius > 0 ? 1 : 0,
    );
    this.uniform1f(
      'u_backgroundActive',
      backgroundSweep > 0 && props.width > 0 && radius > 0 ? 1 : 0,
    );
    this.uniformRGBA('u_color', props.color, true);
    this.uniformRGBA('u_backgroundColor', props.backgroundColor, true);
  },
  fragment: `
    # ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    # else
    precision mediump float;
    # endif

    uniform sampler2D u_texture;
    uniform vec2 u_dimensions;
    uniform float u_pixelRatio;
    uniform float u_alpha;

    varying vec4 v_color;
    varying vec2 v_textureCoords;
    varying vec2 v_nodeCoords;

    uniform float u_rounded;
    uniform float u_radius;
    uniform float u_width;
    uniform float u_sweep;
    uniform float u_backgroundSweep;
    uniform float u_active;
    uniform float u_backgroundActive;
    uniform vec4 u_directions;
    uniform vec2 u_backgroundDirection;
    uniform vec4 u_color;
    uniform vec4 u_backgroundColor;

    void main() {
      vec4 color = texture2D(u_texture, v_textureCoords) * v_color;
      vec2 uv = (v_nodeCoords - 0.5) * u_dimensions;
      float ring = abs(length(uv) - u_radius) - u_width;

      float startEdge = u_directions.y * uv.x - u_directions.x * uv.y;
      float endEdge = u_directions.z * uv.y - u_directions.w * uv.x;
      // Short arcs intersect their half-planes; long arcs take the union.
      float wedge = mix(max(startEdge, endEdge), min(startEdge, endEdge), step(3.14159265359, u_sweep));
      float arc = mix(max(ring, wedge), ring, step(6.28318530718, u_sweep));

      float backgroundEndEdge = u_backgroundDirection.x * uv.y - u_backgroundDirection.y * uv.x;
      float backgroundWedge = mix(max(startEdge, backgroundEndEdge), min(startEdge, backgroundEndEdge), step(3.14159265359, u_backgroundSweep));
      float backgroundArc = mix(max(ring, backgroundWedge), ring, step(6.28318530718, u_backgroundSweep));

      float startCap = length(uv - u_directions.xy * u_radius) - u_width;
      float endCap = length(uv - u_directions.zw * u_radius) - u_width;
      float dist = mix(arc, min(arc, min(startCap, endCap)), u_rounded);
      float backgroundEndCap = length(uv - u_backgroundDirection * u_radius) - u_width;
      float backgroundDist = mix(backgroundArc, min(backgroundArc, min(startCap, backgroundEndCap)), u_rounded);
      float edge = 0.5 / u_pixelRatio;
      float coverage = (1.0 - smoothstep(-edge, edge, dist)) * u_active;
      float backgroundCoverage = (1.0 - smoothstep(-edge, edge, backgroundDist)) * u_backgroundActive;
      vec4 background = u_backgroundColor * (backgroundCoverage * u_alpha);
      color = background + color * (1.0 - background.a);
      vec4 overlay = u_color * (coverage * u_alpha);
      gl_FragColor = overlay + color * (1.0 - overlay.a);
    }
  `,
};
