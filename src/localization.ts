
interface AppLocalization {
	startSlideshow: string;
	startSlideshowInNewWinow: string;
	exit: string;
	endOfDeck: string;
	showExitButton: string;
	print: string;
	printPreview: string;
	close: string;

	printPreviewShownMessage: { start: string; actionLink: string; };

	exportPresentationAsHtml: string;
	exportPresentationSettings: string;

	switchViewsToShowNoteViewer: string;
	switchViewsToShowMarkdownViewer: string;
	unableToGetHtml: string;

	settingsPaneDescription: string;
	showSlidesOverflowSetting: string;
	showSlidesOverflowSetting__description: string;
	hideToolbarButtonSetting: string;
	hideToolbarButtonSetting__description: string;
	toolbarButtonLocationSetting__note: string;
	toolbarButtonLocationSetting__editor: string;
	toolbarButtonLocationSetting: string;
	toolbarButtonLocationSetting__description: string;
	showSpeakerNotesSetting: string;
	showSpeakerNotesSetting__description: string;
	rememberSlideshowPositionSetting: string;
	rememberSlideshowPositionSetting__description: string;

	presentationTheme: string;
	presentationTheme__description: string;
	theme__matchJoplin: string;
	theme__dark: string;
	theme__light: string;
	theme__blackOnWhite: string;
	theme__graphPaper: string;
	theme__darkBlue: string;
	theme__lightBlue: string;
	theme__darkRed: string;

	showSlideNumbers: string;
	showSlideNumbers__description: string;
	slideNumbers__none: string;
	slideNumbers__current: string;
	slideNumbers__currentAndTotal: string;

	disableHeadingTextTransformSetting: string;
	disableHeadingTextTransformSetting__description: string;
	textAlignmentSetting: string;
	textAlignmentSetting__description: string;
	textAlignment__center: string;
	textAlignment__left: string;
	textAlignment__right: string;
	headingAlignmentSetting: string;
	headingAlignmentSetting__description: string;
	hideResourceIconsSetting: string;
	hideResourceIconsSetting__description: string;
	hideMediaPlayerLinksSetting: string;
	hideMediaPlayerLinksSetting__description: string;
}

const defaultStrings: AppLocalization = {
	startSlideshow: 'Start slideshow',
	startSlideshowInNewWinow: 'Start slideshow (new window)',
	exit: 'Exit',
	endOfDeck: 'End of deck',
	showExitButton: 'Show exit button',
	print: 'Print',
	printPreview: 'Print preview',
	close: 'Close',

	printPreviewShownMessage: {
		start: 'A print preview dialog has been opened. It\'s also possible to ',
		actionLink: 'print directly from this page.',
	},
	exportPresentationSettings: 'Presentation export settings',
	exportPresentationAsHtml: 'Export presentation as HTML',

	switchViewsToShowNoteViewer: 'Please open the note viewer for the current note.',
	unableToGetHtml: 'Unable to get the HTML to present.',
	switchViewsToShowMarkdownViewer: [
		'The slides plugin was unable to get the rendered content of the current note. Showing the markdown viewer may help.',
		'Switch views to show the markdown viewer?'
	].join('\n'),

	settingsPaneDescription: 'Settings for RevealJS Integration. ' +
		'If a presentation is ongoing, it may need to be closed and re-opened ' +
		'for these settings to take effect.',
	hideToolbarButtonSetting: 'Hide slideshow button',
	hideToolbarButtonSetting__description: 'Removes the slideshow button from the toolbar. Requires a restart to take effect.',
	toolbarButtonLocationSetting: 'Slideshow button location',
	toolbarButtonLocationSetting__description: 'Choose whether the slideshow button appears in the note toolbar or the editor toolbar. Requires a restart to take effect.',
	toolbarButtonLocationSetting__note: 'Note toolbar',
	toolbarButtonLocationSetting__editor: 'Editor toolbar',
	showSlidesOverflowSetting: 'Allow scrolling large slides',
	showSlidesOverflowSetting__description: 'When a slide\'s content is taller than the visible area, allow scrolling to reveal the rest.',
	showSpeakerNotesSetting: 'Show speaker notes',
	showSpeakerNotesSetting__description: 'Displays speaker notes beneath each slide during the presentation. Add speaker notes to a slide by placing text in a note block at the end of that slide\'s section.',
	rememberSlideshowPositionSetting: 'Remember position in slideshow',
	rememberSlideshowPositionSetting__description:
		'For each note, saves the last open slide and navigates to it when starting a slideshow. This position syncs across devices.',

	presentationTheme: 'Default Theme',
	presentationTheme__description: 'The default theme to be used for displaying, exporting, and printing presentations. '
		+ 'Note that "Match Joplin" only applies to presentations started from within Joplin. Printing and exporting will use a light theme.',
	theme__matchJoplin: 'Match Joplin',
	theme__dark: 'Dark',
	theme__light: 'Light',
	theme__blackOnWhite: 'Black on white',
	theme__graphPaper: 'Graph paper',
	theme__darkBlue: 'Dark blue',
	theme__lightBlue: 'Light blue',
	theme__darkRed: 'Dark red',


	showSlideNumbers: 'Show slide numbers',
	showSlideNumbers__description: 'Displays a slide counter in the bottom-right corner of each slide.',
	slideNumbers__none: 'No',
	slideNumbers__current: 'Current slide number',
	slideNumbers__currentAndTotal: 'Current and total',

	disableHeadingTextTransformSetting: 'Disable uppercase headings',
	disableHeadingTextTransformSetting__description: 'By default, RevealJS displays headings in uppercase. Enable this to preserve the original capitalisation from your note.',
	textAlignmentSetting: 'Text alignment for paragraphs and list items',
	textAlignmentSetting__description: 'Controls the horizontal alignment of paragraphs and list items on each slide.',
	headingAlignmentSetting: 'Text alignment for headings',
	headingAlignmentSetting__description: 'Controls the horizontal alignment of headings (h1–h6) on each slide.',
	textAlignment__center: 'Center (default)',
	textAlignment__left: 'Left',
	textAlignment__right: 'Right',
	hideResourceIconsSetting: 'Hide file icons on resource links',
	hideResourceIconsSetting__description: 'Hides the small file-type icon shown before attachment links.',
	hideMediaPlayerLinksSetting: 'Hide links next to embedded media',
	hideMediaPlayerLinksSetting__description: 'Hides redundant links next to embedded audio, video, and PDF players. Also hides resource links when printing.',
};

const localizations: Record<string, AppLocalization> = {
	en: defaultStrings,
	es: {
		...defaultStrings,
		close: 'Cerrar',
		exit: 'Salir',
		print: 'Imprimir',
	},
};

let localization: AppLocalization|undefined;

const languages = [...navigator.languages];
for (const language of navigator.languages) {
	const localeSep = language.indexOf('-');

	if (localeSep !== -1) {
		languages.push(language.substring(0, localeSep));
	}
}

for (const locale of languages) {
	if (locale in localizations) {
		localization = localizations[locale];
		break;
	}
}

if (!localization) {
	console.log('No supported localization found. Falling back to default.');
	localization = defaultStrings;
}

export default localization!;
