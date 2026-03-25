type Node<T> = {
  value: T;
  next: Node<T>;
};

// NOTE: index operations are 0-based
export default class SinglyLinkedList<T> {
  public length: number;
  private head: Node<T> | undefined;

  constructor() {
    this.length = 0;
    this.head = undefined;
  }

  // NOTE: Ok!
  prepend(item: T): void {
    if (this.head) {
      const oldHead = this.head;
      this.head = { value: item } as Node<T>;
      this.head.next = oldHead;
    } else {
      this.head = { value: item } as Node<T>;
    }

    this.length++;
  }

  // NOTE: Ok!
  insertAt(item: T, idx: number): void {
    if (idx > this.length) return;
    if (idx === 0) return this.prepend(item);
    let currNode = this.head;
    for (let i = 1; i < idx; i++) {
      currNode = currNode?.next;
    }
    const newNode = { value: item } as Node<T>;
    newNode.next = currNode!.next;
    currNode!.next = newNode;
    this.length++;
  }

  //NOTE: Ok!
  append(item: T): void {
    if (this.head) {
      let currNode = this.head;
      while (currNode.next) {
        currNode = currNode.next;
      }
      currNode.next = { value: item } as Node<T>;
    } else {
      this.head = { value: item } as Node<T>;
    }

    this.length++;
  }

  // NOTE: Ok!
  remove(item: T): T | undefined {
    let currNode = this.head;
    if (currNode?.value === item) {
      this.head = currNode.next;
      this.length--;
      return currNode.value;
    }

    for (let i = 1; i < this.length; i++) {
      if (currNode?.next.value === item) {
        const value = currNode.next.value;
        currNode.next = currNode.next.next;
        this.length--;
        return value;
      }
      currNode = currNode!.next;
    }
    return undefined;
  }

  // NOTE: Ok!
  get(idx: number): T | undefined {
    if (this.length === 0 || idx >= this.length) return undefined;
    let currNode = this.head;
    for (let i = 0; i < idx; i++) {
      currNode = currNode?.next;
    }
    return currNode?.value;
  }

  // NOTE: Ok!
  removeAt(idx: number): T | undefined {
    if (idx >= this.length || this.length === 0) return;
    if (idx === 0) {
      const value = this.head?.value;
      this.head = this.head?.next;
      this.length--;
      return value;
    }

    let currNode = this.head;
    for (let i = 1; i < idx; i++) {
      currNode = currNode?.next;
    }
    const value = currNode?.next.value;
    currNode!.next = currNode!.next.next;
    this.length--;
    return value;
  }
}
