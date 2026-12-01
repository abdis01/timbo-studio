export interface SortStep {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  comparisons: number;
  swaps: number;
  note: string;
}

export type SortAlgorithmId = 'quicksort' | 'mergesort' | 'insertionsort' | 'bubblesort';

export function generateSortSteps(
  input: number[],
  algorithm: SortAlgorithmId
): SortStep[] {
  const arr = [...input];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const sortedSet = new Set<number>();

  const pushStep = (
    comparing: number[],
    swapping: number[],
    note: string
  ) => {
    steps.push({
      array: [...arr],
      comparing,
      swapping,
      sorted: Array.from(sortedSet),
      comparisons,
      swaps,
      note,
    });
  };

  pushStep([], [], `Initial array of ${arr.length} elements.`);

  if (algorithm === 'bubblesort') {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        comparisons++;
        pushStep([j, j + 1], [], `Compare ${arr[j]} and ${arr[j + 1]}`);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swaps++;
          pushStep([], [j, j + 1], `Swap ${arr[j + 1]} and ${arr[j]}`);
        }
      }
      sortedSet.add(arr.length - 1 - i);
    }
  } else if (algorithm === 'insertionsort') {
    if (arr.length > 0) sortedSet.add(0);
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      pushStep([i], [], `Select key ${key} at index ${i}`);
      while (j >= 0) {
        comparisons++;
        pushStep([j, j + 1], [], `Compare ${arr[j]} > ${key}`);
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          arr[j] = key;
          swaps++;
          pushStep([], [j, j + 1], `Shift ${arr[j + 1]} right`);
          j--;
        } else {
          break;
        }
      }
      for (let k = 0; k <= i; k++) sortedSet.add(k);
    }
  } else if (algorithm === 'quicksort') {
    const quickSort = (low: number, high: number) => {
      if (low > high) return;
      if (low === high) {
        sortedSet.add(low);
        return;
      }
      const pivot = arr[high];
      let i = low - 1;
      for (let j = low; j < high; j++) {
        comparisons++;
        pushStep([j, high], [], `Compare ${arr[j]} with pivot ${pivot}`);
        if (arr[j] <= pivot) {
          i++;
          if (i !== j) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
            pushStep([], [i, j], `Swap ${arr[i]} and ${arr[j]}`);
          }
        }
      }
      if (i + 1 !== high) {
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        swaps++;
        pushStep([], [i + 1, high], `Place pivot ${pivot} at index ${i + 1}`);
      }
      const pIdx = i + 1;
      sortedSet.add(pIdx);
      quickSort(low, pIdx - 1);
      quickSort(pIdx + 1, high);
    };
    quickSort(0, arr.length - 1);
  } else if (algorithm === 'mergesort') {
    const mergeSort = (left: number, right: number) => {
      if (left >= right) return;
      const mid = Math.floor((left + right) / 2);
      mergeSort(left, mid);
      mergeSort(mid + 1, right);

      const leftSlice = arr.slice(left, mid + 1);
      const rightSlice = arr.slice(mid + 1, right + 1);
      let i = 0;
      let j = 0;
      let k = left;

      while (i < leftSlice.length && j < rightSlice.length) {
        comparisons++;
        pushStep([left + i, mid + 1 + j], [], `Merge compare ${leftSlice[i]} and ${rightSlice[j]}`);
        if (leftSlice[i] <= rightSlice[j]) {
          arr[k] = leftSlice[i++];
        } else {
          arr[k] = rightSlice[j++];
        }
        swaps++;
        pushStep([], [k], `Write ${arr[k]} at index ${k}`);
        k++;
      }
      while (i < leftSlice.length) {
        arr[k] = leftSlice[i++];
        swaps++;
        pushStep([], [k], `Copy remainder ${arr[k]} at index ${k}`);
        k++;
      }
      while (j < rightSlice.length) {
        arr[k] = rightSlice[j++];
        swaps++;
        pushStep([], [k], `Copy remainder ${arr[k]} at index ${k}`);
        k++;
      }
      if (left === 0 && right === arr.length - 1) {
        for (let idx = 0; idx < arr.length; idx++) sortedSet.add(idx);
      }
    };
    mergeSort(0, arr.length - 1);
  }

  for (let idx = 0; idx < arr.length; idx++) sortedSet.add(idx);
  pushStep([], [], `Completed in ${comparisons} comparisons and ${swaps} writes/swaps.`);
  return steps;
}

export type SearchAlgorithmId = 'linear' | 'binary';

export interface SearchStep {
  array: number[];
  low: number;
  high: number;
  mid: number | null;
  foundIndex: number | null;
  comparisons: number;
  note: string;
}

export function generateSearchSteps(
  input: number[],
  target: number,
  algorithm: SearchAlgorithmId
): SearchStep[] {
  const arr = algorithm === 'binary' ? [...input].sort((a, b) => a - b) : [...input];
  const steps: SearchStep[] = [];
  let comparisons = 0;

  if (algorithm === 'linear') {
    steps.push({
      array: arr,
      low: 0,
      high: arr.length - 1,
      mid: null,
      foundIndex: null,
      comparisons: 0,
      note: `Linear Search: scan sequentially for target ${target}.`,
    });
    for (let i = 0; i < arr.length; i++) {
      comparisons++;
      if (arr[i] === target) {
        steps.push({
          array: arr,
          low: i,
          high: i,
          mid: i,
          foundIndex: i,
          comparisons,
          note: `Found ${target} at index ${i} after ${comparisons} comparison(s).`,
        });
        return steps;
      }
      steps.push({
        array: arr,
        low: i + 1,
        high: arr.length - 1,
        mid: i,
        foundIndex: null,
        comparisons,
        note: `Index ${i} has ${arr[i]} != ${target}; advance to ${i + 1}.`,
      });
    }
    steps.push({
      array: arr,
      low: 0,
      high: arr.length - 1,
      mid: null,
      foundIndex: -1,
      comparisons,
      note: `Target ${target} not found after ${comparisons} comparisons.`,
    });
    return steps;
  }

  // Binary search (array sorted ascending)
  let low = 0;
  let high = arr.length - 1;
  steps.push({
    array: arr,
    low,
    high,
    mid: null,
    foundIndex: null,
    comparisons: 0,
    note: `Binary Search on sorted array for target ${target}.`,
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comparisons++;
    if (arr[mid] === target) {
      steps.push({
        array: arr,
        low,
        high,
        mid,
        foundIndex: mid,
        comparisons,
        note: `arr[${mid}] = ${target}: target found in ${comparisons} comparison(s).`,
      });
      return steps;
    }
    if (arr[mid] < target) {
      steps.push({
        array: arr,
        low,
        high,
        mid,
        foundIndex: null,
        comparisons,
        note: `arr[${mid}] = ${arr[mid]} < ${target}: discard left half (new low = ${mid + 1}).`,
      });
      low = mid + 1;
    } else {
      steps.push({
        array: arr,
        low,
        high,
        mid,
        foundIndex: null,
        comparisons,
        note: `arr[${mid}] = ${arr[mid]} > ${target}: discard right half (new high = ${mid - 1}).`,
      });
      high = mid - 1;
    }
  }

  steps.push({
    array: arr,
    low,
    high,
    mid: null,
    foundIndex: -1,
    comparisons,
    note: `low > high: target ${target} not found (${comparisons} comparisons).`,
  });
  return steps;
}
