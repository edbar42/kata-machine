export default function bs_list(haystack: number[], needle: number): boolean {
  if (haystack.length === 0) return false;

  let index: number = Math.floor(haystack.length / 2);

  if (haystack[index] === needle) return true;

  return haystack[index] > needle
    ? bs_list(haystack.slice(undefined, index), needle)
    : bs_list(haystack.slice(index + 1, undefined), needle);
}

