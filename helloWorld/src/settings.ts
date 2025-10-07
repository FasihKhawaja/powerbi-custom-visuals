/*
 *  Power BI Visualizations
 *
 *  Copyright (c) Microsoft Corporation
 *  All rights reserved.
 *  MIT License
 *
 *  Permission is hereby granted, free of charge, to any person obtaining a copy
 *  of this software and associated documentation files (the ""Software""), to deal
 *  in the Software without restriction, including without limitation the rights
 *  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 *  copies of the Software, and to permit persons to whom the Software is
 *  furnished to do so, subject to the following conditions:
 *
 *  The above copyright notice and this permission notice shall be included in
 *  all copies or substantial portions of the Software.
 *
 *  THE SOFTWARE IS PROVIDED *AS IS*, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 *  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 *  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 *  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 *  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 *  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 *  THE SOFTWARE.
 */

"use strict";

import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";

import FormattingSettingsCard = formattingSettings.SimpleCard;
import FormattingSettingsSlice = formattingSettings.Slice;
import FormattingSettingsModel = formattingSettings.Model;

/**
 * Data Point Formatting Card
 */

class BarColorSettings extends FormattingSettingsCard {
  defaultColo = new formattingSettings.ColorPicker({
    name: "defaultColor",
    displayName: "Bar Color",
    value: { value: "#01B8AA" },
  });

  name: string = "barColor";
  displayName: string = "Bar Color";
  slices: Array<FormattingSettingsSlice> = [this.defaultColo];
}

class LabelSettingsCard extends FormattingSettingsCard {
  show = new formattingSettings.ToggleSwitch({
    name: "show",
    displayName: "Show labels",
    value: true,
  });

  color = new formattingSettings.ColorPicker({
    name: "color",
    displayName: "Color",
    value: { value: "#000000" },
  });

  fontSize = new formattingSettings.NumUpDown({
    name: "fontSize",
    displayName: "Font size",
    value: 12,
  });

  name: string = "labels";
  displayName: string = "Labels";
  slices: Array<FormattingSettingsSlice> = [this.show, this.color, this.fontSize];
}
export class XAxisSettings extends FormattingSettingsCard {
  show = new formattingSettings.ToggleSwitch({
    name: "show",
    displayName: "Show Axis",
    value: true,
  });

  color = new formattingSettings.ColorPicker({
    name: "color",
    displayName: "Color",
    value: { value: "#000000" },
  });

  fontSize = new formattingSettings.NumUpDown({
    name: "fontSize",
    displayName: "Font Size",
    value: 12,
  });

  name = "xAxis";
  displayName = "X Axis";
  slices = [this.show, this.color, this.fontSize];
}

export class YAxisSettings extends FormattingSettingsCard {
  show = new formattingSettings.ToggleSwitch({
    name: "show",
    displayName: "Show Axis",
    value: true,
  });

  color = new formattingSettings.ColorPicker({
    name: "color",
    displayName: "Color",
    value: { value: "#000000" },
  });

  fontSize = new formattingSettings.NumUpDown({
    name: "fontSize",
    displayName: "Font Size",
    value: 12,
  });

  tickFormat = new formattingSettings.TextInput({
    name: "tickFormat",
    displayName: "Tick Format (d3)",
    placeholder: 'e.g. ".2s"',
    value: ".2s",
  });

  name = "yAxis";
  displayName = "Y Axis";
  slices = [this.show, this.color, this.fontSize, this.tickFormat];
}
/**
 * visual settings model class
 *
 */
export class VisualFormattingSettingsModel extends FormattingSettingsModel {
  // Create formatting settings model formatting cards

  barColorCard = new BarColorSettings();

  labelSettingsCard = new LabelSettingsCard();

  xAxis = new XAxisSettings();

  yAxis = new YAxisSettings();

  cards = [this.barColorCard, this.labelSettingsCard,this.xAxis,this.yAxis];
}
