export default class Queue<T> {
  public length: number;
  private queue: T[];

  constructor() {
    this.queue = [];
    this.length = 0;
  }

  enqueue(item: T): void {
    this.queue.push(item);
    this.length += 1;
  }

  deque(): T | undefined {
    if (this.length === 0) return undefined;
    this.length -= 1;
    return this.queue.shift();
  }

  peek(): T | undefined {
    return this.queue[0];
  }
}

