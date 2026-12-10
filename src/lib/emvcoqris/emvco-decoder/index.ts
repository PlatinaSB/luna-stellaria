import crc from 'crc';
import type { TLVField } from '../types/tlv';
import { Buffer } from 'buffer';

/**
 * CRC-16/CCITT-FALSE
 *
 * Polynomial: 0x1021
 * Initial:    0xFFFF
 * Final XOR:  0x0000
 */
export function crc16CCITT(data: string): string {
	const checksum = crc.crc16ccitt(Buffer.from(data, 'utf8'), 0xffff);

	return checksum.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Validate the final CRC TLV (6304XXXX).
 */
export function checkCRC(data: string): boolean {
	if (data.length < 8) {
		return false;
	}

	const crcPos = data.length - 8;

	if (data.slice(crcPos, crcPos + 4) !== '6304') {
		return false;
	}

	const expected = data.slice(crcPos + 4).toUpperCase();

	if (!/^[0-9A-F]{4}$/.test(expected)) {
		return false;
	}

	const calculated = crc16CCITT(data.slice(0, crcPos + 4));

	return expected === calculated;
}

/**
 * Decode one TLV level.
 * Nested values must decoded seperately.
 */
export function decodeTLV(data: string): TLVField[] {
	const result: TLVField[] = [];
	let pos = 0;

	while (pos < data.length) {
		if (data.length - pos < 4) {
			throw new Error(`Invalid TLV header at position ${pos}`);
		}

		const fieldId = data.slice(pos, pos + 2);
		const lengthStr = data.slice(pos + 2, pos + 4);

		if (!/^\d{2}$/.test(fieldId) || !/^\d{2}$/.test(lengthStr)) {
			throw new Error(
				`Invalid TLV header at position ${pos}: ${JSON.stringify(data.slice(pos, pos + 4))}`
			);
		}

		const length = Number.parseInt(lengthStr, 10);
		pos += 4;

		if (pos + length > data.length) {
			throw new Error(
				`Invalid TLV length for field ${fieldId}: ` +
					`expected ${length}, got ${data.length - pos} characters`
			);
		}

		const value = data.slice(pos, pos + length);
		pos += length;

		result.push({ id: fieldId, value });
	}

	return result;
}

/**
 * Decode nested fields in the specified ID range.
 */
function decodeRange(data: TLVField[], min: number, max: number): TLVField[] {
	return data.map((item) => {
		const fieldId = Number(item.id);

		if (fieldId >= min && fieldId <= max) {
			return {
				...item,
				value: decodeTLV(item.value as string)
			};
		}

		return { ...item };
	});
}

/**
 * Decode nested fields 26-51.
 */
export function decode26to51(data: TLVField[]): TLVField[] {
	return decodeRange(data, 26, 51);
}

/**
 * Decode nested fields 62.
 */
export function decode62(data: TLVField[]): TLVField[] {
	return data.map((item) =>
		Number(item.id) === 62 ? { ...item, value: decodeTLV(item.value as string) } : { ...item }
	);
}

/**
 * Decode nested field 64.
 */
export function decode64(data: TLVField[]): TLVField[] {
	return data.map((item) =>
		Number(item.id) === 64 ? { ...item, value: decodeTLV(item.value as string) } : { ...item }
	);
}

/**
 * Decode nested fields 65-79.
 */
export function decode65to79(data: TLVField[]): TLVField[] {
	return decodeRange(data, 65, 79);
}

/**
 * Decode nested fields 80-99.
 */
export function decode80to99(data: TLVField[]): TLVField[] {
	return decodeRange(data, 80, 99);
}

/**
 * Validate the outer CRC, then decode each nested field group.
 */
export default function decode(data: string): TLVField[] {
	if (!checkCRC(data)) {
		throw new Error('CRC validation failed');
	}

	let decoded = decodeTLV(data);

	decoded = decode26to51(decoded);
	decoded = decode62(decoded);
	decoded = decode64(decoded);
	decoded = decode65to79(decoded);
	decoded = decode80to99(decoded);

	return decoded;
}
