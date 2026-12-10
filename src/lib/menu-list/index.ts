import type { Pathname } from '$app/types';

export type Tool = { title: string; href: Pathname; description: string };

export type ToolGroup = {
	title: string;
	tools: Tool[];
	/** Use the wider two-column dropdown layout in the header menu. */
	wide?: boolean;
};

export const toolGroups: ToolGroup[] = [
	{
		title: 'AI Tools',
		tools: [
			{
				title: 'IndoBERT AI Text Classification',
				href: '/indobert-ai-text-classification',
				description: 'Adalah alat deteksi teks generatif AI berbahasa Indonesia'
			}
		]
	},
	{
		title: 'Image Tools',
		wide: true,
		tools: [
			{
				title: 'Convert Image',
				href: '/convert',
				description: 'Convert images between formats'
			},
			{
				title: 'Compress Image',
				href: '/compress',
				description: 'Reduce image file size'
			},
			{
				title: 'QR Code Generator',
				href: '/qrcode-generator',
				description: 'QR Code Generator with various format and quality'
			}
		]
	},
	{
		title: 'Miscellaneous Tools',
		tools: [
			{
				title: '24 Card Game',
				href: '/24cardgame',
				description: 'solve 24 card puzzles'
			},
			{
				title: 'QRIS Decoder',
				href: '/qris-decoder',
				description: 'QRIS or EMV QR Code Decoder'
			},
			{
				title: 'QRIS Encoder',
				href: '/qris-encoder',
				description: 'QRIS or EMV QR Code Encoder'
			}
		]
	}
];
