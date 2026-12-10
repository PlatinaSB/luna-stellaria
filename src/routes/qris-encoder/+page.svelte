<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Label } from '$lib/components/ui/label/index.js';
	import Seo from '$lib/components/seo.svelte';
	import { absoluteUrl } from '$lib/seo.js';
	import { Textarea } from '$lib/components/ui/textarea/index.js';
	import { qris_encode } from '$lib/emvcoqris';
	import type { TLVField } from '$lib/emvcoqris/types/tlv';

	const description = 'QRIS or EMV QR Code Encoder';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: 'QRIS or EMV QR Code Encoder',
		url: absoluteUrl('/qris-encoder'),
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Any',
		browserRequirements: 'Requires JavaScript',
		description,
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
	};

	let payload = $state('');
	let result = $state('');
	let error = $state('');
	let copied = $state(false);

	function encodePayload() {
		result = '';
		error = '';
		copied = false;

		if (!payload.trim()) return;

		try {
			const parsed: unknown = JSON.parse(payload);

			if (!Array.isArray(parsed)) {
				throw new Error('Input must be a JSON array of TLV fields');
			}

			// Basic structural validation before encoding.
			for (const item of parsed) {
				if (typeof item !== 'object' || item === null || !('id' in item) || !('value' in item)) {
					throw new Error('Each field must contain id and value properties');
				}
			}

			result = qris_encode(parsed as TLVField[]);
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to encode QRIS payload';
		}
	}

	async function copyResult() {
		try {
			await navigator.clipboard.writeText(result);
			copied = true;
		} catch {
			error = 'Unable to copy result to clipboard';
		}
	}

	function clear() {
		payload = '';
		result = '';
		error = '';
		copied = false;
	}
</script>

<Seo title="QRIS or EMV QR Code Encoder" {description} path="/qris-encoder" {jsonLd} />

<div class="flex min-h-screen items-center justify-center px-4 py-8">
	<Card class=" w-full max-w-3xl shadow-xl">
		<CardHeader>
			<CardTitle class="text-2xl">
				<h1 class="contents">QRIS or EMV QR Code Encoder</h1>
			</CardTitle>
		</CardHeader>

		<CardContent class="space-y-6">
			<div class="space-y-2">
				<Label for="payload" class="text-sm font-medium">TL V fields (JSON)</Label>

				<Textarea
					id="payload"
					bind:value={payload}
					oninput={encodePayload}
					placeholder="Enter a JSON array of TLV fields..."
					class="min-h-48 font-mono text-sm"
				/>

				<p class="text-sm text-muted-foreground">
					Enter an array of objects with id and value properties. Nested fields can use arrays as
					their value.
				</p>

				<div class="flex flex-wrap gap-2">
					<button
						type="button"
						class="rounded-md border px-4 py-2 text-sm hover:bg-muted"
						onclick={clear}
					>
						Clear
					</button>

					{#if result}
						<button
							type="button"
							class="rounded-md border px-4 py-2 text-sm hover:bg-muted"
							onclick={copyResult}
						>
							{copied ? 'Copied' : 'Copy result'}
						</button>
					{/if}
				</div>
			</div>

			{#if error}
				<div
					role="alert"
					class="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
				>
					{error}
				</div>
			{/if}

			{#if result}
				<div class="space-y-3">
					<h2 class="text-lg font-semibold">Encoded QRIS payload</h2>

					<Textarea value={result} readonly class="min-h-32 font-mono text-sm" />

					<p class="text-sm text-muted-foreground">The output includes the final CRC field.</p>
				</div>
			{/if}
		</CardContent>
	</Card>
</div>
