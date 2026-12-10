import crc from 'crc';
import type { TLVField } from '../types/tlv';

/**
 * CRC-16/CCITT-FALSE
 *
 * Polynomial: 0x1021
 * Initial:    0xFFFF
 * Final XOR:  0x0000
 */

export function crc16CCITT(data: string): string {
	const checksum = crc.crc16ccitt(data, 0xffff);

	return checksum.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Encode one TLV level.
 * Nested values must already be encoded as strings.
 */
export function encodeTLV(data: TLVField[]): string {
	const result: string[] = [];

	for (const item of data) {
		const fieldId = String(item.id);
		const value = item.value;

		if (!/^\d{2}$/.test(fieldId)) {
			throw new Error(`Invalid field ID: ${JSON.stringify(fieldId)}`);
		}

		if (typeof value !== 'string') {
			throw new TypeError(`Field ${fieldId}: value must be a string at this encoding level`);
		}

		const length = value.length;

		if (length > 99) {
			throw new Error(`Field ${fieldId}: value length ${length} exceeds the two-digit TLV limit`);
		}

		result.push(`${fieldId}${String(length).padStart(2, '0')}${value}`);
	}

	return result.join('');
}

/**
 * Encode nested fields within the specified ID range.
 */
function encodeRange(data: TLVField[], min: number, max: number): TLVField[] {
	return data.map((item) => {
		const fieldId = Number(item.id);

		if (fieldId >= min && fieldId <= max && Array.isArray(item.value)) {
			return {
				...item,
				value: encodeTLV(item.value)
			};
		}

		return { ...item };
	});
}

/**
 * Encode nested fields 26-51.
 */
export function encode26to51(data: TLVField[]): TLVField[] {
	return encodeRange(data, 26, 51);
}

/**
 * Encode nested field 62.
 */
export function encode62(data: TLVField[]): TLVField[] {
	return data.map((item) =>
		Number(item.id) === 62 && Array.isArray(item.value)
			? { ...item, value: encodeTLV(item.value) }
			: { ...item }
	);
}

/**
 * Encode nested field 64.
 */
export function encode64(data: TLVField[]): TLVField[] {
	return data.map((item) =>
		Number(item.id) === 64 && Array.isArray(item.value)
			? { ...item, value: encodeTLV(item.value) }
			: { ...item }
	);
}

/**
 * Encode nested fields 65-79.
 */
export function encode65to79(data: TLVField[]): TLVField[] {
	return encodeRange(data, 65, 79);
}

/**
 * Encode nested fields 80-99.
 */
export function encode80to99(data: TLVField[]): TLVField[] {
	return encodeRange(data, 80, 99);
}

/**
 * Encode TLV data, encode nested fields using their respective
 * handlers, and append the CRC TLV (6304XXXX).
 */
export default function encode(data: TLVField[]): string {
	let encoded = encode26to51(data);
	encoded = encode62(encoded);
	encoded = encode64(encoded);
	encoded = encode65to79(encoded);
	encoded = encode80to99(encoded);

	const payload = encodeTLV(encoded);

	// CRC covers the payload plus the CRC tag and length ("6304").
	const checksum = crc16CCITT(payload + '6304');

	return `${payload}6304${checksum}`;
}
