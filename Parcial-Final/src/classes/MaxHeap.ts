import type { Song } from "./Song";

export class MinHeap {
    heap: Song[];
    initial : Song[];

    constructor(initial: Song[]) {
        this.heap = [];
        this.initial = initial;

        if (initial.length > 0) {
            this.heap = [...initial];
            this.heapify();
        }
    }

    push(value: Song) : void {
        this.heap.push(value);
        this.percolateUp();
    }

    pop() : Song | undefined {
        if (this.heap.length === 0) {
            return undefined;
        }

        const n = this.heap.length;
        this.swap(0, n - 1);

        const min = this.heap.pop();
        this.percolateDown(0);
        return min;
    }

    heapify() {
        const start = Math.floor(this.heap.length / 2) - 1;
        for (let i = start; i >= 0; i--) {
            this.percolateDown(i);
        }
    }

    percolateDown(index: number) : void{
        let curr = index;
        while(2*curr + 1 < this.heap.length) {
            const left = 2*curr + 1;
            const right = 2*curr + 2;

            const minChild = (right < this.heap.length && this.heap[right].rate < this.heap[left].rate) 
            ? right : left;

            if (this.heap[curr].rate > this.heap[minChild].rate) {
                this.swap(curr, minChild);
                curr = minChild;
            }else {
                break;
            }
        }
    }

    percolateUp() : void{
        let curr = this.heap.length - 1;

        while(curr > 0) {
            const parent = Math.floor((curr - 1) / 2);
            if (this.heap[curr].rate < this.heap[parent].rate) {
                this.swap(curr, parent);
                curr = parent;
            } else {
                break;
            }
        }
    }

    swap(i: number, j: number) : void{
        const temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    }

    size() : number {
        return this.heap.length;
    }

    toArray() : Song [] {
        return [...this.heap];
    }
}

export class MaxHeap {
    heap: Song[];
    initial: Song[];

    constructor(initial: Song[]) {
        this.heap = [];
        this.initial = initial;

        if (initial.length > 0) {
            this.heap = [...initial];
            this.heapify();
        }
    }

    push(value: Song): void {
        this.heap.push(value);
        this.percolateUp();
    }

    pop(): Song | undefined {
        if (this.heap.length === 0) {
            return undefined;
        }

        const n = this.heap.length;
        this.swap(0, n - 1);

        const max = this.heap.pop();
        this.percolateDown(0);
        return max;
    }

    heapify(): void {
        const start = Math.floor(this.heap.length / 2) - 1;
        for (let i = start; i >= 0; i--) {
            this.percolateDown(i);
        }
    }

    percolateDown(index: number): void {
        let curr = index;
        while (2 * curr + 1 < this.heap.length) {
            const left = 2 * curr + 1;
            const right = 2 * curr + 2;

            const maxChild = (right < this.heap.length && this.heap[right].rate > this.heap[left].rate)
                ? right
                : left;

            if (this.heap[curr].rate < this.heap[maxChild].rate) {
                this.swap(curr, maxChild);
                curr = maxChild;
            } else {
                break;
            }
        }
    }

    percolateUp(): void {
        let curr = this.heap.length - 1;

        while (curr > 0) {
            const parent = Math.floor((curr - 1) / 2);
            if (this.heap[curr].rate > this.heap[parent].rate) {
                this.swap(curr, parent);
                curr = parent;
            } else {
                break;
            }
        }
    }

    swap(i: number, j: number): void {
        const temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    }

    size(): number {
        return this.heap.length;
    }

    toArray(): Song[] {
        return [...this.heap];
    }
}