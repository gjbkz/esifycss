// vlq does not expose its declarations through its package exports.
declare module 'vlq' {
    export function decode(value: string): Array<number>;
    export function encode(value: number | Array<number>): string;
}
