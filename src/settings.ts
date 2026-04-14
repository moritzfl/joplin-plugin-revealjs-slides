import joplin from "api";
import localization from "./localization";
import { SettingItemType, SettingStorage, ToolbarButtonLocation } from "api/types";
import type PresentationDialog from "./dialog/PresentationDialog";
import { PresentationSettings, PresentationTheme, SlideNumbersMode, TextAlignment } from "./types";

const showSlidesOverflowKey = 'show-slides-overflow-y';
const showSpeakerNotesKey = 'show-speaker-notes-on-slides';
const hideToolbarButton = 'hide-toolbar-button';
const toolbarButtonLocationKey = 'toolbar-button-location';
const presentationThemeKey = 'presentation-theme-key';
const showSlideNumbersKey = 'slide-numbers-mode';
const rememberSlideshowPositionKey = 'remember-slideshow-position';
const disableHeadingTextTransformKey = 'disable-heading-text-transform';
const textAlignmentKey = 'text-alignment';
const headingAlignmentKey = 'heading-alignment';
const hideResourceIconsKey = 'hide-resource-icons';
const hideMediaPlayerLinksKey = 'hide-media-player-links';

export const getSettings = async (): Promise<PresentationSettings> => {
	return {
		scrollsOverflow: await joplin.settings.value(showSlidesOverflowKey),
		showSpeakerNotes: await joplin.settings.value(showSpeakerNotesKey),
		theme: await joplin.settings.value(presentationThemeKey) || PresentationTheme.MatchJoplin,
		slideNumbers: await joplin.settings.value(showSlideNumbersKey),
		printView: false,
		disableHeadingTextTransform: await joplin.settings.value(disableHeadingTextTransformKey) ?? false,
		textAlignment: await joplin.settings.value(textAlignmentKey) || TextAlignment.Center,
		headingAlignment: await joplin.settings.value(headingAlignmentKey) || TextAlignment.Center,
		hideResourceIcons: await joplin.settings.value(hideResourceIconsKey) ?? false,
		hideMediaPlayerLinks: await joplin.settings.value(hideMediaPlayerLinksKey) ?? false,
	};
};

export const remembersSlideshowPosition = async (): Promise<boolean> => {
	return await joplin.settings.value(rememberSlideshowPositionKey) || false;
};

export const registerAndApplySettings = async (presentationDialog: PresentationDialog) => {
	const applySettings = async () => {
		const settings = await getSettings();
		presentationDialog.setSettings(settings);
	};

	const sectionName = 'revealjs-integration';
	await joplin.settings.registerSection(sectionName, {
		label: 'RevealJS Integration',
		iconName: 'fas fa-play',
		description: localization.settingsPaneDescription,
	});

	// Editor fullscreen setting
	await joplin.settings.registerSettings({
		// --- Appearance ---
		[presentationThemeKey]: {
			public: true,
			section: sectionName,

			label: localization.presentationTheme,
			description: localization.presentationTheme__description,

			type: SettingItemType.String,
			isEnum: true,
			storage: SettingStorage.File,
			value: PresentationTheme.MatchJoplin,
			options: {
				[PresentationTheme.MatchJoplin]: localization.theme__matchJoplin,
				[PresentationTheme.Dark]: localization.theme__dark,
				[PresentationTheme.Light]: localization.theme__light,
				[PresentationTheme.BlackOnWhite]: localization.theme__blackOnWhite,
				[PresentationTheme.GraphPaper]: localization.theme__graphPaper,
				[PresentationTheme.LightBlue]: localization.theme__lightBlue,
				[PresentationTheme.DarkBlue]: localization.theme__darkBlue,
				[PresentationTheme.DarkRed]: localization.theme__darkRed,
				// [PresentationTheme.Serif]: localization.theme__serif,
				// [PresentationTheme.Solarized]: localization.theme__solarized,
			},
		},
		[disableHeadingTextTransformKey]: {
			public: true,
			section: sectionName,

			label: localization.disableHeadingTextTransformSetting,
			description: localization.disableHeadingTextTransformSetting__description,
			type: SettingItemType.Bool,
			storage: SettingStorage.File,
			value: false,
		},
		[headingAlignmentKey]: {
			public: true,
			section: sectionName,

			label: localization.headingAlignmentSetting,
			description: localization.headingAlignmentSetting__description,
			type: SettingItemType.String,
			isEnum: true,
			storage: SettingStorage.File,
			value: TextAlignment.Center,
			options: {
				[TextAlignment.Center]: localization.textAlignment__center,
				[TextAlignment.Left]: localization.textAlignment__left,
				[TextAlignment.Right]: localization.textAlignment__right,
			},
		},
		[textAlignmentKey]: {
			public: true,
			section: sectionName,

			label: localization.textAlignmentSetting,
			description: localization.textAlignmentSetting__description,
			type: SettingItemType.String,
			isEnum: true,
			storage: SettingStorage.File,
			value: TextAlignment.Center,
			options: {
				[TextAlignment.Center]: localization.textAlignment__center,
				[TextAlignment.Left]: localization.textAlignment__left,
				[TextAlignment.Right]: localization.textAlignment__right,
			},
		},
		// --- Slide behavior ---
		[rememberSlideshowPositionKey]: {
			public: true,
			section: sectionName,
			label: localization.rememberSlideshowPositionSetting,
			description: localization.rememberSlideshowPositionSetting__description,
			type: SettingItemType.Bool,
			storage: SettingStorage.File,
			value: true,
		},
		[showSlidesOverflowKey]: {
			public: true,
			section: sectionName,

			label: localization.showSlidesOverflowSetting,
			description: localization.showSlidesOverflowSetting__description,
			type: SettingItemType.Bool,
			value: true,
		},
		[showSpeakerNotesKey]: {
			public: true,
			section: sectionName,

			label: localization.showSpeakerNotesSetting,
			description: localization.showSpeakerNotesSetting__description,
			type: SettingItemType.Bool,
			value: false,
		},
		[showSlideNumbersKey]: {
			public: true,
			section: sectionName,

			label: localization.showSlideNumbers,
			description: localization.showSlideNumbers__description,
			type: SettingItemType.String,
			isEnum: true,
			storage: SettingStorage.File,
			value: SlideNumbersMode.None,
			options: {
				[SlideNumbersMode.None]: localization.slideNumbers__none,
				[SlideNumbersMode.Current]: localization.slideNumbers__current,
				[SlideNumbersMode.CurrentAndTotal]: localization.slideNumbers__currentAndTotal,
			},
		},
		// --- Content visibility ---
		[hideResourceIconsKey]: {
			public: true,
			section: sectionName,
			label: localization.hideResourceIconsSetting,
			description: localization.hideResourceIconsSetting__description,
			type: SettingItemType.Bool,
			storage: SettingStorage.File,
			value: false,
		},
		[hideMediaPlayerLinksKey]: {
			public: true,
			section: sectionName,
			label: localization.hideMediaPlayerLinksSetting,
			description: localization.hideMediaPlayerLinksSetting__description,
			type: SettingItemType.Bool,
			storage: SettingStorage.File,
			value: false,
		},
		// --- Advanced ---
		[hideToolbarButton]: {
			public: true,
			advanced: true,
			section: sectionName,

			label: localization.hideToolbarButtonSetting,
			description: localization.hideToolbarButtonSetting__description,
			type: SettingItemType.Bool,
			value: false,
		},
		[toolbarButtonLocationKey]: {
			public: true,
			advanced: true,
			section: sectionName,

			label: localization.toolbarButtonLocationSetting,
			description: localization.toolbarButtonLocationSetting__description,
			value: ToolbarButtonLocation.NoteToolbar,
			type: SettingItemType.String,
			isEnum: true,
			options: {
				[ToolbarButtonLocation.EditorToolbar]: localization.toolbarButtonLocationSetting__editor,
				[ToolbarButtonLocation.NoteToolbar]: localization.toolbarButtonLocationSetting__note,
			},
		},
	});

	await joplin.settings.onChange(_event => {
		void applySettings();
	});

	await applySettings();
}