import { Day } from "../Day";

export class Day1 extends Day {
    private dial = 0;
    private dialAtZeroCount = 0;

    private rotateDial(instruction: string): void {
        const direction = instruction[0] === "L" ? -1 : 1;
        const distance = parseInt(instruction.slice(1), 10);

        this.dial = (this.dial + direction * distance + 100) % 100;
        if (this.dial === 0) {
            this.dialAtZeroCount += 1;
        }
    }

    private reset() {
        this.dial = 50;
        this.dialAtZeroCount = 0;
    }

    solvePart1(input: string): number {
        console.log("Input:", input);
        const lines = input.split("\n").map(line => line.trim()).filter(line => line.length > 0);

        this.reset();
        lines.forEach(line => this.rotateDial(line));

        return this.dialAtZeroCount;
    }

    solvePart2(input: string): number {
        // TODO: Implement Part 2 solution
        console.log("Input:", input);
        return 0;
    }

    get day(): number {
        return 1;
    }
}
