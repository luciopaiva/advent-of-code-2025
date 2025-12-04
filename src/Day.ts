export abstract class Day {
    abstract get day(): number;

    abstract solvePart1(input: string): number | string;
    abstract solvePart2(input: string): number | string;
}
