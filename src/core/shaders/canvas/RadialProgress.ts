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
import type { CanvasShaderType } from '../../renderers/canvas/CanvasShaderNode.js';

type ComputedRadialProgressValues = {
  radius: number;
  lineWidth: number;
  startAngle: number;
  endAngle: number;
  color: string;
  backgroundColor: string;
};

export const RadialProgress: CanvasShaderType<
  RadialProgressProps,
  ComputedRadialProgressValues
> = {
  props: RadialProgressTemplate.props,
  saveAndRestore: true,
  update(node) {
    const props = this.props!;
    const computed = this.computed;
    // The WebGL ring extends one width to either side of its centerline.
    computed.radius = node.h * 0.5 * props.radius - props.width;
    computed.lineWidth = props.width * 2;
    computed.startAngle = props.offset - Math.PI * 0.5;
    computed.endAngle = computed.startAngle + props.range * props.progress;
    computed.color = this.toColorString(props.color);
    computed.backgroundColor = this.toColorString(props.backgroundColor);
  },
  render(ctx, node, renderContext) {
    renderContext();
    const computed = this.computed as ComputedRadialProgressValues;
    if (
      this.props!.range === 0 ||
      computed.lineWidth <= 0 ||
      computed.radius <= 0
    ) {
      return;
    }

    const { tx, ty } = node.globalTransform!;
    const { w, h } = node.props;
    ctx.beginPath();
    ctx.rect(tx, ty, w, h);
    ctx.clip();
    ctx.lineWidth = computed.lineWidth;
    ctx.lineCap = this.props!.rounded === true ? 'round' : 'butt';

    ctx.strokeStyle = computed.backgroundColor;
    ctx.beginPath();
    ctx.arc(
      tx + w * 0.5,
      ty + h * 0.5,
      computed.radius,
      computed.startAngle,
      computed.startAngle + this.props!.range,
    );
    ctx.stroke();

    if (this.props!.progress === 0) {
      return;
    }

    ctx.strokeStyle = computed.color;
    ctx.beginPath();
    ctx.arc(
      tx + w * 0.5,
      ty + h * 0.5,
      computed.radius,
      computed.startAngle,
      computed.endAngle,
    );
    ctx.stroke();
  },
};
