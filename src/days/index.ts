import { Day } from "../Day";
import { Day1 } from "./Day1";
import { Day2 } from "./Day2";

export const days: Record<number, Day> = {
    1: new Day1(),
    2: new Day2(),
};
