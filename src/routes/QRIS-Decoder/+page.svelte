<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label/index.js';
	import Seo from '$lib/components/seo.svelte';
	import { absoluteUrl } from '$lib/seo.js';
	import { Textarea } from '$lib/components/ui/textarea/index.js';
	import { qris_decode } from '$lib/emvcoqris';
	import type { TLVField } from '$lib/emvcoqris/types/tlv';

	const description = 'QRIS or EMV QR Code Decoder';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: 'QRIS or EMV QR Code Decoder',
		url: absoluteUrl('/qris-decoder'),
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Any',
		browserRequirements: 'Requires JavaScript',
		description,
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
	};

	let payload = $state('');
	let result = $state<TLVField[]>([]);
	let error = $state('');
	let copied = $state(false);

	function decodePayload() {
		result = [];
		error = '';
		copied = false;

		if (!payload.trim()) {
			return;
		}

		try {
			result = qris_decode(payload.trim());
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to decode QRIS payload';
		}
	}

	function formatValue(value: string | TLVField[]): string {
		return typeof value === 'string' ? value : JSON.stringify(value, null, 2);
	}

	async function copyResult() {
		try {
			await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
			copied = true;
		} catch {
			error = 'Unable to copy result to clipboard';
		}
	}
</script>

<Seo title="QRIS or EMV QR Code Decoder" {description} path="/qris-decoder" {jsonLd} />

<div class="flex min-h-screen items-center justify-center px-4 py-8">
	<Card class="w-full max-w-3xl shadow-xl">
		<CardHeader class="space-y-4">
			<CardTitle class="text-2xl">
				<h1 class="contents">QRIS or EMV QR Code Decoder</h1>
			</CardTitle>
		</CardHeader>

		<CardContent class="space-y-6">
			<div class="space-y-2">
				<Label for="payload" class="text-sm font-medium">Masukkan kode hasil scan QR</Label>

				<Textarea
					id="payload"
					bind:value={payload}
					oninput={decodePayload}
					placeholder="Paste your QRIS or EMV QR Code payload here..."
					class="min-h-28 font-mono text-sm"
				/>

				<div class="flex flex-wrap gap-2">
					<button
						type="button"
						class="rounded-md border px-4 py-2 text-sm hover:bg-muted"
						onclick={() => {
							payload = '';
							result = [];
							error = '';
							copied = false;
						}}
					>
						Clear
					</button>

					{#if result.length > 0}
						<button
							type="button"
							class="rounded-md border px-4 py-2 text-sm hover:bg-muted"
							onclick={copyResult}
						>
							{copied ? 'Copied' : 'Copy JSON'}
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

			{#if result.length > 0}
				<div class="space-y-3">
					<h2 class="text-lg font-semibold">Decoded fields</h2>

					<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
						{#each result as field, index (`${field.id}-${index}`)}
							<div class="space-y-1">
								<Label class="text-sm font-medium">
									Field {field.id}
								</Label>

								{#if typeof field.value === 'string'}
									<Input value={field.value} readonly />
								{:else}
									<Textarea
										value={formatValue(field.value)}
										readonly
										class="min-h-24 font-mono text-xs"
									/>
								{/if}
							</div>
						{/each}
					</div>

					<div class="space-y-2">
						<h2 class="text-lg font-semibold">JSON output</h2>
						<Textarea
							value={JSON.stringify(result, null, 2)}
							readonly
							class="min-h-64 font-mono text-xs"
						/>
					</div>
				</div>
			{:else if !error && payload.trim()}
				<p class="text-sm text-muted-foreground">No fields decoded.</p>
			{/if}
		</CardContent>
	</Card>
</div>
