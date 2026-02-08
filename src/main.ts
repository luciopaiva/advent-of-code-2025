import "./style.css";
import { days } from "./days";
import { Day } from "./Day";

let currentDay: Day | null = null;

function getInput(): string {
    return (document.getElementById("input") as HTMLTextAreaElement).value;
}

function getInput2(): string {
    return (document.getElementById("input2") as HTMLTextAreaElement).value;
}

function showHome(): void {
    document.getElementById("home")!.style.display = "block";
    document.getElementById("day-view")!.style.display = "none";
    document.title = "Advent of Code 2025";
    currentDay = null;
}

function showDay(dayNumber: number): void {
    const day = days[dayNumber];
    if (!day) {
        console.error(`Day ${dayNumber} not found`);
        return;
    }

    currentDay = day;
    document.getElementById("home")!.style.display = "none";
    document.getElementById("day-view")!.style.display = "block";
    document.getElementById("day-number")!.textContent = String(dayNumber);
    document.getElementById("problem-link")!.setAttribute("href", `https://adventofcode.com/2025/day/${dayNumber}`);
    document.title = `Day ${dayNumber} - Advent of Code 2025`;

    // Reset results
    document.getElementById("result-part1")!.textContent = "-";
    document.getElementById("result-part2")!.textContent = "-";
}

function handleHashChange(): void {
    const hash = window.location.hash;
    const match = hash.match(/^#day(\d+)$/);
    if (match) {
        showDay(parseInt(match[1], 10));
    } else {
        showHome();
    }
}

// Event listeners
document.getElementById("back-home")?.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.hash = "";
});

document.getElementById("load-example")?.addEventListener("click", async () => {
    if (currentDay) {
        try {
            const response = await fetch(currentDay.exampleInputPath);
            if (!response.ok) throw new Error("File not found");
            const text = await response.text();
            (document.getElementById("input") as HTMLTextAreaElement).value = text;
        } catch (e) {
            console.error("Failed to load example input:", e);
            alert("Example input file not found");
        }
    }
});

document.getElementById("load-puzzle")?.addEventListener("click", async () => {
    if (currentDay) {
        try {
            const response = await fetch(currentDay.puzzleInputPath);
            if (!response.ok) throw new Error("File not found");
            const text = await response.text();
            (document.getElementById("input") as HTMLTextAreaElement).value = text;
        } catch (e) {
            console.error("Failed to load puzzle input:", e);
            alert("Puzzle input file not found");
        }
    }
});

document.getElementById("solve-part1")?.addEventListener("click", () => {
    if (currentDay) {
        const result = currentDay.solvePart1(getInput());
        document.getElementById("result-part1")!.textContent = String(result);
    }
});

document.getElementById("solve-part2")?.addEventListener("click", () => {
    if (currentDay) {
        const result = currentDay.solvePart2(getInput2());
        document.getElementById("result-part2")!.textContent = String(result);
    }
});

document.getElementById("load-example2")?.addEventListener("click", async () => {
    if (currentDay) {
        try {
            const response = await fetch(currentDay.exampleInputPath);
            if (!response.ok) throw new Error("File not found");
            const text = await response.text();
            (document.getElementById("input2") as HTMLTextAreaElement).value = text;
        } catch (e) {
            console.error("Failed to load example input:", e);
            alert("Example input file not found");
        }
    }
});

document.getElementById("load-puzzle2")?.addEventListener("click", async () => {
    if (currentDay) {
        try {
            const response = await fetch(currentDay.puzzleInputPath);
            if (!response.ok) throw new Error("File not found");
            const text = await response.text();
            (document.getElementById("input2") as HTMLTextAreaElement).value = text;
        } catch (e) {
            console.error("Failed to load puzzle input:", e);
            alert("Puzzle input file not found");
        }
    }
});

// Handle hash changes
window.addEventListener("hashchange", handleHashChange);

// Initial load
handleHashChange();
