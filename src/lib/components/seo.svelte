<script lang="ts">
	import { page } from '$app/state';
	import { SITE, absoluteUrl } from '$lib/seo.js';

	interface Props {
		title: string;
		description?: string;
		/** Canonical path. Defaults to the current URL so pages cannot drift from their route. */
		path?: string;
		image?: string;
		imageAlt?: string;
		type?: 'website' | 'article';
		noindex?: boolean;
		suffix?: boolean;
		jsonLd?: Record<string, unknown> | Record<string, unknown>[];
	}

	let {
		title,
		description = SITE.defaultDescription,
		path,
		image = SITE.defaultImage,
		imageAlt,
		type = 'website',
		noindex = false,
		suffix = true,
		jsonLd
	}: Props = $props();

	const canonicalPath = $derived(path ?? page.url.pathname);
	const fullTitle = $derived(suffix ? `${title} | ${SITE.name}` : title);
	const canonical = $derived(absoluteUrl(canonicalPath));
	const imageUrl = $derived(image.startsWith('http') ? image : absoluteUrl(image));
	const imageAltText = $derived(imageAlt ?? fullTitle);
	const imageType = $derived(
		/\.png$/i.test(imageUrl)
			? 'image/png'
			: /\.webp$/i.test(imageUrl)
				? 'image/webp'
				: /\.jpe?g$/i.test(imageUrl)
					? 'image/jpeg'
					: undefined
	);
	const jsonLdString = $derived(jsonLd ? JSON.stringify(jsonLd).replace(/</g, '\\u003c') : '');
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />

	{#if noindex}
		<meta name="robots" content="noindex, nofollow" />
	{:else}
		<link rel="canonical" href={canonical} />
		<meta
			name="robots"
			content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
		/>
	{/if}

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={SITE.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={imageUrl} />
	{#if imageType}
		<meta property="og:image:type" content={imageType} />
	{/if}
	<meta property="og:image:width" content="1920" />
	<meta property="og:image:height" content="1080" />
	<meta property="og:image:alt" content={imageAltText} />
	<meta property="og:locale" content={SITE.locale} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content={SITE.twitter} />
	<meta name="twitter:creator" content={SITE.twitter} />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
	<meta name="twitter:image:alt" content={imageAltText} />

	{#if jsonLdString}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- jsonLdString escapes "<" so it cannot break out of the script tag -->
		{@html `<script type="application/ld+json">${jsonLdString}<\u002fscript>`}
	{/if}
</svelte:head>
