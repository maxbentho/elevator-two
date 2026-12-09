// Portfolio deck — slides exported from Figma (Tidal › Human Version) at 2x (3840×2160).
// Every coordinate is in Figma frame units (1920×1080), copied from the Figma layers.
//
// Video geometry:
//   box   = the video layer's bounds [x, y, w, h]
//   clip  = visible area when a parent frame clips the layer (optional)
//   mode  = 'fill' → Figma "Fill" (cover, centred) | 'crop' → Figma "Crop"
//   crop  = for 'crop': [sx, tx, sy, ty] — the visible part of the video, as fractions
//           (shows video x ∈ [tx, tx+sx], y ∈ [ty, ty+sy])
//   radius = corner radius of the layer
//   (crop values calibrated pixel-by-pixel against the Figma 2x render)
//   overlay = image drawn above the video (e.g. a device frame), same rect as the box

export type DeckVideo = {
	src: string;
	box: [number, number, number, number];
	clip?: [number, number, number, number];
	mode: 'fill' | 'crop';
	ar?: number; // display aspect ratio (w/h) of the video, incl. non-square pixels — used for 'fill'
	crop?: [number, number, number, number];
	radius?: number;
	overlay?: string;
};

// Clickable area on a slide (e.g. contact details), in Figma frame units.
export type DeckLink = {
	href: string;
	label: string;
	box: [number, number, number, number];
};

export type DeckSlide = {
	id: string;
	title: string;
	videos?: DeckVideo[];
	links?: DeckLink[];
};

export const DECK_WIDTH = 1920;
export const DECK_HEIGHT = 1080;

export const slides: DeckSlide[] = [
	{
		id: '01-about',
		title: 'About',
		links: [{ label: 'Email', href: 'mailto:m.bentho@gmail.com', box: [188, 1016, 172, 34] }],
		videos: [{ src: 'about-intro', box: [728, 0, 1513.9, 1080], clip: [728, 0, 1192, 1080], mode: 'crop', crop: [0.838, 0.09825, 1, 0] }],
	},
	{
		id: '02-dr-martens',
		title: 'Dr. Martens',
		videos: [{ src: 'dm-main', box: [756.8, 213.95, 1134.4, 638.1], mode: 'fill', ar: 1.77778 }],
	},
	{
		id: '03-dr-martens-assets',
		title: 'Dr. Martens — Assets',
		videos: [
			{ src: 'dm-commerce', box: [132, 104, 601.6, 878.9], mode: 'fill', ar: 0.68449 },
			{ src: 'dm-capture-a', box: [850, 104, 815, 478], mode: 'fill', ar: 1.70534 },
			{ src: 'dm-capture-b', box: [850, 704, 815, 279], mode: 'crop', crop: [1, 0, 0.58275, 0.25575] },
		],
	},
	{ id: '04-thom-browne', title: 'Thom Browne' },
	{
		id: '05-thom-browne-assets',
		title: 'Thom Browne — Assets',
		videos: [
			{ src: 'tb-1', box: [791, 116, 710.8, 414.9], mode: 'fill', ar: 1.71429 },
			{ src: 'tb-2', box: [1606, 295, 203.6, 414.3], mode: 'fill', ar: 0.50385 },
		],
	},
	{
		id: '06-wajer',
		title: 'Wajer',
		videos: [{ src: 'wajer-site', box: [786, 242.5, 1075.5, 586], mode: 'fill', ar: 1.78598 }],
	},
	{
		id: '07-wajer-assets',
		title: 'Wajer — Assets',
		videos: [
			{ src: 'wajer-2', box: [1719, 32, 124, 220], mode: 'fill', ar: 0.5625 },
			{ src: 'wajer-3', box: [1477, 173, 206, 367], mode: 'fill', ar: 0.56204 },
			{ src: 'wajer-1', box: [40, 79.6, 209, 232], mode: 'crop', crop: [1.00025, 0, 0.62725, 0.186] },
			{ src: 'wajer-fenders', box: [99, 853, 183, 147], mode: 'fill', ar: 1.25 },
			{ src: 'wajer-4', box: [282, 79.6, 185, 162], mode: 'crop', crop: [0.976, 0.022, 0.452, 0.2445] },
			{ src: 'wajer-sh020', box: [181, 418, 194, 194], mode: 'fill', ar: 1 },
			{ src: 'wajer-ani004', box: [1220, 884, 148, 169], mode: 'crop', crop: [0.701, 0.3, 1.00025, 0] },
			{ src: 'wajer-anchor', box: [1683, 709, 160, 190], mode: 'crop', crop: [0.67275, 0.32675, 1, 0] },
		],
	},
	{
		id: '08-hashgraph',
		title: 'Hashgraph',
		videos: [{ src: 'hashgraph-site', box: [779, 79.5, 1090.5, 801], mode: 'crop', crop: [0.69148, 0.15438, 0.93675, 0.06875] }],
	},
	{
		id: '09-hashgraph-assets',
		title: 'Hashgraph — Assets',
		videos: [
			{ src: 'hashgraph-2', box: [1392, 104, 464, 874], mode: 'crop', crop: [0.9185, 0.01, 0.797, 0.10875] },
			{ src: 'hashgraph-1', box: [854, 102, 464, 875.63], mode: 'crop', crop: [0.95175, 0.0255, 0.832, 0.084] },
		],
	},
	{
		id: '10-uber',
		title: 'Uber',
		videos: [{ src: 'uber-1', box: [870.75, 165.5, 906.5, 735], mode: 'fill', ar: 1.23333, radius: 15 }],
	},
	{
		id: '11-uber-assets',
		title: 'Uber — Assets',
		videos: [
			{ src: 'uber-2', box: [28.8, 79.6, 1069, 866.26], mode: 'fill', ar: 1.23333 },
			{ src: 'uber-3', box: [1188, 241, 673, 412.86], mode: 'fill', ar: 1.62857 },
			{ src: 'uber-4', box: [1254, 708, 542.94, 282], mode: 'crop', crop: [0.87, 0.11, 0.89, 0.112] },
		],
	},
	{
		id: '12-rolex',
		title: 'Rolex',
		videos: [{ src: 'rolex-globe', box: [889.5, 79.5, 869.5, 911], mode: 'crop', crop: [1.00104, -0.00027, 1.0045, 0] }],
	},
	{
		id: '13-rolex-assets',
		title: 'Rolex — Assets',
		videos: [
			{ src: 'rolex-1', box: [90, 242, 1049.79, 597], mode: 'fill', ar: 1.75844 },
			{ src: 'rolex-2', box: [1362, 84.82, 460, 941.14], mode: 'crop', crop: [1, 0, 0.96775, 0.03225], radius: 30 },
		],
	},
	{ id: '14-tudor', title: 'Tudor' },
	{
		id: '15-tudor-assets',
		title: 'Tudor — Assets',
		videos: [{ src: 'tudor-1', box: [1172, 134, 591.75, 789], mode: 'fill', ar: 0.75, overlay: 'tudor-ipad-overlay.png' }],
	},
	{ id: '16-chanel', title: 'Chanel' },
	{
		id: '17-chanel-assets',
		title: 'Chanel — Assets',
		videos: [
			{ src: 'chanel-1', box: [1260.03, 258, 192, 142], mode: 'crop', crop: [0.95275, 0.03, 1, 0] },
			{ src: 'chanel-2', box: [1590, 552, 202, 343], mode: 'fill', ar: 0.58889 },
			{ src: 'chanel-3', box: [70, 185.25, 1047.25, 686.2], mode: 'crop', crop: [1, 0, 1.0075, -0.0045] },
		],
	},
	{ id: '18-koche', title: 'Koché' },
	{
		id: '19-koche-assets',
		title: 'Koché — Assets',
		videos: [
			{ src: 'koche-1', box: [95, 244, 1068.93, 592.27], mode: 'fill', ar: 1.80694 },
			{ src: 'koche-2', box: [1339, 219, 499.8, 620.64], mode: 'crop', crop: [0.999, 0.0005, 1, 0] },
		],
	},
	{ id: '20-soda-wine', title: 'Soda Wine' },
	{
		id: '21-soda-wine-stories',
		title: 'Soda Wine — Soda Stories',
		videos: [{ src: 'soda-bingo', box: [1367.53, 89, 355.73, 444.5], mode: 'crop', crop: [0.98056, 0.00926, 0.6892, 0.15358] /* trims the black bands baked into the video */ }, { src: 'soda-1', box: [1367.53, 547, 355.73, 445], mode: 'crop', crop: [0.9995, 0, 0.7765, 0.166] }],
	},
	{
		id: '22-get-in-touch',
		title: 'Get in touch',
		links: [
			{ label: 'Email', href: 'mailto:m.bentho@gmail.com', box: [188, 876, 172, 34] },
			{ label: 'Phone', href: 'tel:+31611440341', box: [188, 911, 140, 34] },
			{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/maxbentho/', box: [188, 946, 210, 34] },
			{ label: 'Instagram', href: 'https://www.instagram.com/maxbentho/', box: [188, 981, 110, 34] },
			{ label: 'Website', href: 'https://maxbentho.com', box: [188, 1016, 130, 34] },
		],
	},
];
