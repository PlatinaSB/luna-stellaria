import encoder from './emvco-encoder';
import decoder from './emvco-decoder';
import type { TLVField } from './types/tlv';

export function qris_encode(data: TLVField[]): string {
	const result = encoder(data);
	return result;
}

export function qris_decode(data: string): TLVField[] {
	const result = decoder(data);
	return result;
}
