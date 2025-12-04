export abstract class Day {
    abstract get day(): number;

    abstract get exampleInput(): string;
    abstract get puzzleInput(): string;

    abstract solvePart1(input: string): number | string;
    abstract solvePart2(input: string): number | string;
}
