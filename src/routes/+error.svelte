<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Seo from '$lib/components/seo.svelte';

	const title = page.status === 404 ? 'Page not found' : 'Something went wrong';
</script>

<Seo
	{title}
	description="The page you were looking for could not be found."
	path={page.url.pathname}
	noindex
/>

<h1 class="text-6xl font-bold tracking-tight">{page.status}</h1>
<p class="text-lg text-muted-foreground">{title}</p>
<a href={resolve('/')} class="mt-4 text-sm underline underline-offset-4">Back to home</a>
