export default class Stack<T> {
  public length: number;
  private stack: T[];

  constructor() {
    this.stack = [];
    this.length = 0;
  }

  push(item: T): void {
    this.stack.push(item);
    this.length += 1;
  }

  pop(): T | undefined {
    if (this.length === 0) return;
    this.length -= 1;
    return this.stack.pop();
  }
  peek(): T | undefined {
    if (this.length === 0) return;
    return this.stack[this.length - 1];
  }
}

