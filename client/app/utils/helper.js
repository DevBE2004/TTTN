export function getRandomElements(array, count = 5) {
  // Create a copy to avoid modifying the original array
  const arr = [...array];
  const result = [];
  const len = arr.length;
  count = Math.min(count, len); // Ensure we don't select more than available

  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * (len - i));
    result.push(arr[randomIndex]);
    // Swap the selected element to the end to avoid duplicates
    [arr[randomIndex], arr[len - 1 - i]] = [arr[len - 1 - i], arr[randomIndex]];
  }

  return result;
}
