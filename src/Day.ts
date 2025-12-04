export abstract class Day {
    abstract get day(): number;

    get exampleInputPath(): string {
        const dayStr = String(this.day).padStart(2, "0");
        return `/inputs/day${dayStr}-example.txt`;
    }

    get puzzleInputPath(): string {
        const dayStr = String(this.day).padStart(2, "0");
        return `/inputs/day${dayStr}-puzzle.txt`;
    }

    abstract solvePart1(input: string): number | string;
    abstract solvePart2(input: string): number | string;
}
