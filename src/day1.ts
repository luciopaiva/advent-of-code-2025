import "./style.css";

function getInput(): string {
    return (document.getElementById("input") as HTMLTextAreaElement).value;
}

function solvePart1(input: string): number {
    // TODO: Implement Part 1 solution
    console.log("Input:", input);
    return 0;
}

function solvePart2(input: string): number {
    // TODO: Implement Part 2 solution
    console.log("Input:", input);
    return 0;
}

document.getElementById("solve-part1")?.addEventListener("click", () => {
    const result = solvePart1(getInput());
    document.getElementById("result-part1")!.textContent = String(result);
});

document.getElementById("solve-part2")?.addEventListener("click", () => {
    const result = solvePart2(getInput());
    document.getElementById("result-part2")!.textContent = String(result);
});
