export class GMath {
    static clamp(value: number, min: number, max: number): number {
        if (value < min) return min;
        if (value > max) return max;
        return value;
    }

    static converge(value: number, target: number, range: number): number {
        const min = target - range;
        const max = target + range;

        if (value > min && value < max) return target;
        return value;
    }
}
