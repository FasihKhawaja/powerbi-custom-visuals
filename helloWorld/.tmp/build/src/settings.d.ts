import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";
import FormattingSettingsCard = formattingSettings.SimpleCard;
import FormattingSettingsSlice = formattingSettings.Slice;
import FormattingSettingsModel = formattingSettings.Model;
/**
 * Data Point Formatting Card
 */
declare class BarColorSettings extends FormattingSettingsCard {
    defaultColo: formattingSettings.ColorPicker;
    name: string;
    displayName: string;
    slices: Array<FormattingSettingsSlice>;
}
declare class LabelSettingsCard extends FormattingSettingsCard {
    show: formattingSettings.ToggleSwitch;
    color: formattingSettings.ColorPicker;
    fontSize: formattingSettings.NumUpDown;
    name: string;
    displayName: string;
    slices: Array<FormattingSettingsSlice>;
}
export declare class XAxisSettings extends FormattingSettingsCard {
    show: formattingSettings.ToggleSwitch;
    color: formattingSettings.ColorPicker;
    fontSize: formattingSettings.NumUpDown;
    name: string;
    displayName: string;
    slices: (formattingSettings.ToggleSwitch | formattingSettings.ColorPicker | formattingSettings.NumUpDown)[];
}
export declare class YAxisSettings extends FormattingSettingsCard {
    show: formattingSettings.ToggleSwitch;
    color: formattingSettings.ColorPicker;
    fontSize: formattingSettings.NumUpDown;
    tickFormat: formattingSettings.TextInput;
    name: string;
    displayName: string;
    slices: (formattingSettings.ToggleSwitch | formattingSettings.ColorPicker | formattingSettings.NumUpDown | formattingSettings.TextInput)[];
}
/**
 * visual settings model class
 *
 */
export declare class VisualFormattingSettingsModel extends FormattingSettingsModel {
    barColorCard: BarColorSettings;
    labelSettingsCard: LabelSettingsCard;
    xAxis: XAxisSettings;
    yAxis: YAxisSettings;
    cards: (BarColorSettings | LabelSettingsCard | XAxisSettings | YAxisSettings)[];
}
export {};
