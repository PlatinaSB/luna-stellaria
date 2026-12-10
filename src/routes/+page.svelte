<script>
	import * as Card from '$lib/components/ui/card/index.js';
	import Seo from '$lib/components/seo.svelte';
	import { SITE, absoluteUrl, publicTools } from '$lib/seo.js';

	import { resolve } from '$app/paths';
	import { imageTools, miscTools, aiTools } from '$lib/menu-list/index.js';

	const toolGroups = [
		{ title: 'AI Tools', tools: aiTools },
		{ title: 'Image Tools', tools: imageTools },
		{ title: 'Miscellaneous Tools', tools: miscTools }
	];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': `${SITE.url}/#website`,
				url: `${SITE.url}/`,
				name: SITE.name,
				description: SITE.defaultDescription,
				inLanguage: 'en',
				publisher: { '@id': `${SITE.url}/#organization` }
			},
			{
				'@type': 'Organization',
				'@id': `${SITE.url}/#organization`,
				name: SITE.name,
				url: `${SITE.url}/`,
				logo: `${SITE.url}/icons/icon_512.png`,
				sameAs: ['https://github.com/PlatinaSB/luna-stellaria']
			},
			{
				'@type': 'ItemList',
				name: 'Luna Stellaria browser tools',
				itemListElement: publicTools.map((tool, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					url: absoluteUrl(tool.path),
					name: tool.title
				}))
			}
		]
	};
</script>

<Seo title={SITE.name} description={SITE.defaultDescription} path="/" suffix={false} {jsonLd} />

<div class="mx-auto w-full max-w-5xl px-4 py-8">
	<div class="space-y-2 text-center">
		<h1 class="text-4xl font-bold tracking-tight">Luna Stellaria</h1>
		<p class="text-muted-foreground">
			Free, privacy-friendly browser tools for images, QR codes, QRIS/EMV payloads, puzzles, and
			text.
		</p>
	</div>

	<Card.Root class="mt-6">
		<Card.Header class="pb-3">
			<Card.Title class="text-center">My Tools</Card.Title>
		</Card.Header>

		<Card.Content>
			<div class="grid gap-6 text-left md:grid-cols-3">
				{#each toolGroups as group (group.title)}
					<section>
						<h2 class="mb-2 text-center text-lg font-semibold">{group.title}</h2>
						<div class="grid gap-2">
							{#each group.tools as tool (tool.title)}
								<a
									href={resolve(tool.href)}
									class="block rounded-md border p-3 transition hover:bg-muted"
								>
									<div class="font-medium">{tool.title}</div>
									<div class="text-sm text-muted-foreground">{tool.description}</div>
								</a>
							{/each}
						</div>
					</section>
				{/each}
			</div>
		</Card.Content>
	</Card.Root>
</div>
