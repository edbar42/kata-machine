export default function bubble_sort(arr: number[]): void {
  let swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = 1; i < arr.length; i++) {
      if (arr[i - 1] > arr[i]) {
        swapped = true;
        let temp = arr[i - 1];
        arr[i - 1] = arr[i];
        arr[i] = temp;
      }
    }
  }
}

// NOTE: optimized for the inner loop
export function bubble_sort_optimized(arr: number[]): void {
  let swapped = true;
  for (let j = arr.length; j > 1; j--) {
    if (!swapped) break;
    swapped = false;
    for (let i = 1; i < j; i++) {
      if (arr[i - 1] > arr[i]) {
        swapped = true;
        let temp = arr[i - 1];
        arr[i - 1] = arr[i];
        arr[i] = temp;
      }
    }
  }
}
