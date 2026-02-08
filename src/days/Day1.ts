import { Day } from "../Day";

export class Day1 extends Day {
    private dial = 0;
    private dialAtZeroCount = 0;

    private rotateDial(instruction: string, isPart2 = false): void {
        const direction = instruction[0] === "L" ? -1 : 1;
        const distance = parseInt(instruction.slice(1), 10);

        if (isPart2) {
            const crossings = Math.floor((this.dial + direction * distance + 100) / 100);
            this.dialAtZeroCount += crossings;
        }

        this.dial = (this.dial + direction * distance + 100) % 100;
        
        if (this.dial === 0) {
            this.dialAtZeroCount += 1;
        }
    }

    private reset() {
        this.dial = 50;
        this.dialAtZeroCount = 0;
    }

    solve(input: string, isPart2 = false): void {
        this.reset();
        const lines = input.split("\n").map(line => line.trim()).filter(line => line.length > 0);
        lines.forEach(line => this.rotateDial(line, isPart2));
    }

    solvePart1(input: string): number {
        this.solve(input, false);
        return this.dialAtZeroCount;
    }

    solvePart2(input: string): number {
        this.solve(input, true);
        return this.dialAtZeroCount;
    }

    get day(): number {
        return 1;
    }
}
