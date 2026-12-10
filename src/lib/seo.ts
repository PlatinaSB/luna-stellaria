import type { Pathname } from '$app/types';

export const SITE = {
	name: 'Luna Stellaria',
	url: 'https://luna-stellaria.com',
	twitter: '@Platina_SB',
	locale: 'en_US',
	defaultImage: '/demo.png',
	defaultDescription:
		'Free browser-based tools for converting and compressing images, generating QR codes, decoding QRIS/EMV payloads, solving 24 card puzzles, and detecting Indonesian AI text. No install, no sign-up.'
} as const;

export type PublicTool = {
	path: Pathname;
	title: string;
	description: string;
	priority: number;
	changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
};

export const publicTools: PublicTool[] = [
	{
		path: '/convert',
		title: 'Convert Image',
		description: 'Convert images between JPEG, PNG, and WebP formats privately in your browser.',
		priority: 0.9,
		changefreq: 'weekly'
	},
	{
		path: '/compress',
		title: 'Compress Image',
		description: 'Reduce image file size while keeping quality, directly in your browser.',
		priority: 0.9,
		changefreq: 'weekly'
	},
	{
		path: '/qrcode-generator',
		title: 'QR Code Generator',
		description:
			'Generate downloadable QR codes in PNG, JPEG, or WebP with custom error correction.',
		priority: 0.8,
		changefreq: 'weekly'
	},
	{
		path: '/qris-encoder',
		title: 'QRIS Encoder',
		description: 'Build QRIS and EMV QR payloads from TLV fields with automatic CRC-16 checksums.',
		priority: 0.8,
		changefreq: 'monthly'
	},
	{
		path: '/qris-decoder',
		title: 'QRIS Decoder',
		description:
			'Decode QRIS and EMV QR payloads and inspect every TLV field directly in your browser.',
		priority: 0.8,
		changefreq: 'monthly'
	},
	{
		path: '/24cardgame',
		title: '24 Card Game',
		description: 'Find a solution to any 24 card game puzzle from four numbers instantly.',
		priority: 0.7,
		changefreq: 'monthly'
	},
	{
		path: '/indobert-ai-text-classification',
		title: 'IndoBERT AI Text Classification',
		description:
			'Detect Indonesian AI-generated text with IndoBERT and get a free AI-text classification.',
		priority: 0.7,
		changefreq: 'monthly'
	},
	{
		path: '/about',
		title: 'About',
		description: 'Learn about Luna Stellaria and the free browser tools it offers.',
		priority: 0.4,
		changefreq: 'monthly'
	}
];

export const absoluteUrl = (path: string) =>
	`${SITE.url}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;
