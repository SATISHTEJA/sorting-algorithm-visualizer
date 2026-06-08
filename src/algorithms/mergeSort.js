export const mergeSort = (array) => {
  const animations = [];
  const arr = [...array];

  mergeSortHelper(arr, 0, arr.length - 1, animations);

  return animations;
};

function mergeSortHelper(arr, left, right, animations) {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);

  mergeSortHelper(arr, left, mid, animations);
  mergeSortHelper(arr, mid + 1, right, animations);

  merge(arr, left, mid, right, animations);
}

function merge(arr, left, mid, right, animations) {
  const temp = [];

  let i = left;
  let j = mid + 1;

  while (i <= mid && j <= right) {
    animations.push({
      type: "compare",
      indices: [i, j],
    });

    if (arr[i] <= arr[j]) {
      temp.push(arr[i++]);
    } else {
      temp.push(arr[j++]);
    }
  }

  while (i <= mid) {
    temp.push(arr[i++]);
  }

  while (j <= right) {
    temp.push(arr[j++]);
  }

  for (let k = left; k <= right; k++) {
    arr[k] = temp[k - left];

    animations.push({
      type: "overwrite",
      index: k,
      value: arr[k],
    });
  }
}