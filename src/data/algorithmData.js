export const algorithms = [
    {
        name: "Bubble Sort",

        tagline: "Simple comparison-based sorting algorithm.",

        best: "O(n)",

        average: "O(n²)",

        worst: "O(n²)",

        space: "O(1)",

        stable: "Yes",

        inplace: "Yes",

        description:
            "Bubble Sort repeatedly compares adjacent elements and swaps them whenever they are in the wrong order. After each pass, the largest unsorted element moves to its correct position.",

        advantages: [
            "Easy to understand and implement",
            "Stable sorting algorithm",
            "Requires no extra memory",
            "Works well for small datasets"
        ],

        disadvantages: [
            "Very slow for large datasets",
            "O(n²) average and worst-case complexity",
            "Performs many unnecessary comparisons"
        ],

        code: {

            Java: `import java.util.*;

public class BubbleSort {

    static void bubbleSort(int[] arr) {

        int n = arr.length;

        for(int i = 0; i < n - 1; i++) {

            boolean swapped = false;

            for(int j = 0; j < n - i - 1; j++) {

                if(arr[j] > arr[j + 1]) {

                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;

                    swapped = true;
                }
            }

            if(!swapped)
                break;
        }
    }

    public static void main(String[] args) {

        int[] arr = {64, 34, 25, 12, 22, 11, 90};

        bubbleSort(arr);

        System.out.println("Sorted Array:");

        for(int num : arr)
            System.out.print(num + " ");
    }
}`,

            C: `#include <stdio.h>

void bubbleSort(int arr[], int n) {

    for(int i = 0; i < n - 1; i++) {

        int swapped = 0;

        for(int j = 0; j < n - i - 1; j++) {

            if(arr[j] > arr[j + 1]) {

                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                swapped = 1;
            }
        }

        if(!swapped)
            break;
    }
}

int main() {

    int arr[] = {64,34,25,12,22,11,90};

    int n = sizeof(arr)/sizeof(arr[0]);

    bubbleSort(arr,n);

    printf("Sorted Array:\\n");

    for(int i=0;i<n;i++)
        printf("%d ",arr[i]);

    return 0;
}`,

            "C++": `#include <iostream>
using namespace std;

void bubbleSort(int arr[], int n){

    for(int i=0;i<n-1;i++){

        bool swapped=false;

        for(int j=0;j<n-i-1;j++){

            if(arr[j]>arr[j+1]){

                swap(arr[j],arr[j+1]);

                swapped=true;
            }
        }

        if(!swapped)
            break;
    }
}

int main(){

    int arr[]={64,34,25,12,22,11,90};

    int n=sizeof(arr)/sizeof(arr[0]);

    bubbleSort(arr,n);

    cout<<"Sorted Array"<<endl;

    for(int i=0;i<n;i++)
        cout<<arr[i]<<" ";

    return 0;
}`,

            Python: `def bubble_sort(arr):

    n = len(arr)

    for i in range(n-1):

        swapped = False

        for j in range(n-i-1):

            if arr[j] > arr[j+1]:

                arr[j], arr[j+1] = arr[j+1], arr[j]

                swapped = True

        if not swapped:
            break


arr = [64,34,25,12,22,11,90]

bubble_sort(arr)

print("Sorted Array:")

print(arr)`
        }
    },
{
  name: "Selection Sort",

  tagline: "Repeatedly selects the smallest element and places it in its correct position.",

  best: "O(n²)",

  average: "O(n²)",

  worst: "O(n²)",

  space: "O(1)",

  stable: "No",

  inplace: "Yes",

  description:
    "Selection Sort repeatedly finds the minimum element from the unsorted portion of the array and swaps it with the first unsorted element until the entire array is sorted.",

  advantages: [
    "Easy to understand and implement",
    "Requires only constant extra memory",
    "Performs fewer swaps than Bubble Sort",
    "Suitable for small datasets"
  ],

  disadvantages: [
    "Poor performance on large datasets",
    "Always O(n²) comparisons",
    "Not a stable sorting algorithm"
  ],

  code: {

    Java: `import java.util.*;

public class SelectionSort {

    static void selectionSort(int[] arr) {

        int n = arr.length;

        for(int i = 0; i < n - 1; i++) {

            int minIndex = i;

            for(int j = i + 1; j < n; j++) {

                if(arr[j] < arr[minIndex]) {

                    minIndex = j;

                }

            }

            int temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;

        }

    }

    public static void main(String[] args) {

        int[] arr = {64,25,12,22,11};

        selectionSort(arr);

        System.out.println("Sorted Array:");

        for(int num : arr)
            System.out.print(num + " ");

    }

}`,

    C: `#include <stdio.h>

void selectionSort(int arr[], int n){

    for(int i=0;i<n-1;i++){

        int min=i;

        for(int j=i+1;j<n;j++){

            if(arr[j]<arr[min])
                min=j;

        }

        int temp=arr[i];
        arr[i]=arr[min];
        arr[min]=temp;

    }

}

int main(){

    int arr[]={64,25,12,22,11};

    int n=sizeof(arr)/sizeof(arr[0]);

    selectionSort(arr,n);

    printf("Sorted Array:\\n");

    for(int i=0;i<n;i++)
        printf("%d ",arr[i]);

    return 0;

}`,

    "C++": `#include <iostream>
using namespace std;

void selectionSort(int arr[], int n){

    for(int i=0;i<n-1;i++){

        int min=i;

        for(int j=i+1;j<n;j++){

            if(arr[j]<arr[min])
                min=j;

        }

        swap(arr[i],arr[min]);

    }

}

int main(){

    int arr[]={64,25,12,22,11};

    int n=sizeof(arr)/sizeof(arr[0]);

    selectionSort(arr,n);

    cout<<"Sorted Array"<<endl;

    for(int i=0;i<n;i++)
        cout<<arr[i]<<" ";

    return 0;

}`,

    Python: `def selection_sort(arr):

    n = len(arr)

    for i in range(n-1):

        min_index = i

        for j in range(i+1,n):

            if arr[j] < arr[min_index]:

                min_index = j

        arr[i], arr[min_index] = arr[min_index], arr[i]


arr = [64,25,12,22,11]

selection_sort(arr)

print("Sorted Array:")

print(arr)`
  }
},
{
  name: "Insertion Sort",

  tagline: "Builds the sorted array one element at a time.",

  best: "O(n)",

  average: "O(n²)",

  worst: "O(n²)",

  space: "O(1)",

  stable: "Yes",

  inplace: "Yes",

  description:
    "Insertion Sort works by taking one element at a time and inserting it into its correct position in the already sorted portion of the array. It is efficient for small or nearly sorted datasets.",

  advantages: [
    "Easy to implement",
    "Stable sorting algorithm",
    "Efficient for small datasets",
    "Performs well on nearly sorted arrays",
    "Requires no extra memory"
  ],

  disadvantages: [
    "Slow for large datasets",
    "O(n²) average and worst-case complexity",
    "Not suitable for large unsorted arrays"
  ],

  code: {

    Java: `import java.util.*;

public class InsertionSort {

    static void insertionSort(int[] arr) {

        int n = arr.length;

        for(int i = 1; i < n; i++) {

            int key = arr[i];
            int j = i - 1;

            while(j >= 0 && arr[j] > key) {

                arr[j + 1] = arr[j];
                j--;

            }

            arr[j + 1] = key;

        }

    }

    public static void main(String[] args) {

        int[] arr = {12,11,13,5,6};

        insertionSort(arr);

        System.out.println("Sorted Array:");

        for(int num : arr)
            System.out.print(num + " ");

    }

}`,

    C: `#include <stdio.h>

void insertionSort(int arr[], int n){

    for(int i = 1; i < n; i++){

        int key = arr[i];
        int j = i - 1;

        while(j >= 0 && arr[j] > key){

            arr[j + 1] = arr[j];
            j--;

        }

        arr[j + 1] = key;

    }

}

int main(){

    int arr[] = {12,11,13,5,6};

    int n = sizeof(arr)/sizeof(arr[0]);

    insertionSort(arr,n);

    printf("Sorted Array:\\n");

    for(int i=0;i<n;i++)
        printf("%d ",arr[i]);

    return 0;

}`,

    "C++": `#include <iostream>
using namespace std;

void insertionSort(int arr[], int n){

    for(int i = 1; i < n; i++){

        int key = arr[i];
        int j = i - 1;

        while(j >= 0 && arr[j] > key){

            arr[j + 1] = arr[j];
            j--;

        }

        arr[j + 1] = key;

    }

}

int main(){

    int arr[] = {12,11,13,5,6};

    int n = sizeof(arr)/sizeof(arr[0]);

    insertionSort(arr,n);

    cout<<"Sorted Array"<<endl;

    for(int i=0;i<n;i++)
        cout<<arr[i]<<" ";

    return 0;

}`,

    Python: `def insertion_sort(arr):

    n = len(arr)

    for i in range(1, n):

        key = arr[i]
        j = i - 1

        while j >= 0 and arr[j] > key:

            arr[j + 1] = arr[j]
            j -= 1

        arr[j + 1] = key


arr = [12,11,13,5,6]

insertion_sort(arr)

print("Sorted Array:")

print(arr)`
  }
},
{
  name: "Merge Sort",

  tagline: "Efficient divide-and-conquer sorting algorithm.",

  best: "O(n log n)",

  average: "O(n log n)",

  worst: "O(n log n)",

  space: "O(n)",

  stable: "Yes",

  inplace: "No",

  description:
    "Merge Sort recursively divides the array into two halves, sorts each half, and then merges the sorted halves into a single sorted array. It guarantees O(n log n) time complexity.",

  advantages: [
    "Guaranteed O(n log n) performance",
    "Stable sorting algorithm",
    "Efficient for large datasets",
    "Works well for linked lists",
    "Suitable for external sorting"
  ],

  disadvantages: [
    "Requires O(n) extra memory",
    "Recursive implementation",
    "Not an in-place sorting algorithm"
  ],

  code: {

    Java: `import java.util.*;

public class MergeSort {

    static void merge(int[] arr, int l, int m, int r) {

        int n1 = m - l + 1;
        int n2 = r - m;

        int[] L = new int[n1];
        int[] R = new int[n2];

        for(int i = 0; i < n1; i++)
            L[i] = arr[l + i];

        for(int j = 0; j < n2; j++)
            R[j] = arr[m + 1 + j];

        int i = 0, j = 0, k = l;

        while(i < n1 && j < n2) {

            if(L[i] <= R[j])
                arr[k++] = L[i++];
            else
                arr[k++] = R[j++];

        }

        while(i < n1)
            arr[k++] = L[i++];

        while(j < n2)
            arr[k++] = R[j++];

    }

    static void mergeSort(int[] arr, int l, int r) {

        if(l < r) {

            int m = (l + r) / 2;

            mergeSort(arr, l, m);
            mergeSort(arr, m + 1, r);

            merge(arr, l, m, r);

        }

    }

    public static void main(String[] args) {

        int[] arr = {38,27,43,3,9,82,10};

        mergeSort(arr,0,arr.length-1);

        System.out.println("Sorted Array:");

        for(int num : arr)
            System.out.print(num + " ");

    }

}`,

    C: `#include <stdio.h>

void merge(int arr[], int l, int m, int r){

    int n1 = m-l+1;
    int n2 = r-m;

    int L[n1], R[n2];

    for(int i=0;i<n1;i++)
        L[i]=arr[l+i];

    for(int j=0;j<n2;j++)
        R[j]=arr[m+1+j];

    int i=0,j=0,k=l;

    while(i<n1 && j<n2){

        if(L[i]<=R[j])
            arr[k++]=L[i++];
        else
            arr[k++]=R[j++];

    }

    while(i<n1)
        arr[k++]=L[i++];

    while(j<n2)
        arr[k++]=R[j++];

}

void mergeSort(int arr[], int l, int r){

    if(l<r){

        int m=(l+r)/2;

        mergeSort(arr,l,m);
        mergeSort(arr,m+1,r);

        merge(arr,l,m,r);

    }

}

int main(){

    int arr[]={38,27,43,3,9,82,10};

    int n=sizeof(arr)/sizeof(arr[0]);

    mergeSort(arr,0,n-1);

    printf("Sorted Array:\\n");

    for(int i=0;i<n;i++)
        printf("%d ",arr[i]);

    return 0;

}`,

    "C++": `#include <iostream>
using namespace std;

void merge(int arr[], int l, int m, int r){

    int n1=m-l+1;
    int n2=r-m;

    int L[n1],R[n2];

    for(int i=0;i<n1;i++)
        L[i]=arr[l+i];

    for(int j=0;j<n2;j++)
        R[j]=arr[m+1+j];

    int i=0,j=0,k=l;

    while(i<n1 && j<n2){

        if(L[i]<=R[j])
            arr[k++]=L[i++];
        else
            arr[k++]=R[j++];

    }

    while(i<n1)
        arr[k++]=L[i++];

    while(j<n2)
        arr[k++]=R[j++];

}

void mergeSort(int arr[], int l, int r){

    if(l<r){

        int m=(l+r)/2;

        mergeSort(arr,l,m);
        mergeSort(arr,m+1,r);

        merge(arr,l,m,r);

    }

}

int main(){

    int arr[]={38,27,43,3,9,82,10};

    int n=sizeof(arr)/sizeof(arr[0]);

    mergeSort(arr,0,n-1);

    cout<<"Sorted Array"<<endl;

    for(int i=0;i<n;i++)
        cout<<arr[i]<<" ";

    return 0;

}`,

    Python: `def merge(arr, l, m, r):

    left = arr[l:m+1]
    right = arr[m+1:r+1]

    i = j = 0
    k = l

    while i < len(left) and j < len(right):

        if left[i] <= right[j]:
            arr[k] = left[i]
            i += 1
        else:
            arr[k] = right[j]
            j += 1

        k += 1

    while i < len(left):
        arr[k] = left[i]
        i += 1
        k += 1

    while j < len(right):
        arr[k] = right[j]
        j += 1
        k += 1


def merge_sort(arr, l, r):

    if l < r:

        m = (l + r) // 2

        merge_sort(arr, l, m)
        merge_sort(arr, m + 1, r)

        merge(arr, l, m, r)


arr = [38,27,43,3,9,82,10]

merge_sort(arr, 0, len(arr)-1)

print("Sorted Array:")

print(arr)`
  }
},
{
  name: "Quick Sort",

  tagline: "Fast divide-and-conquer sorting algorithm using a pivot.",

  best: "O(n log n)",

  average: "O(n log n)",

  worst: "O(n²)",

  space: "O(log n)",

  stable: "No",

  inplace: "Yes",

  description:
    "Quick Sort selects a pivot element, partitions the array into elements smaller and larger than the pivot, and recursively sorts the partitions. It is one of the fastest sorting algorithms in practice.",

  advantages: [
    "Very fast in practice",
    "Average O(n log n) time complexity",
    "In-place sorting algorithm",
    "Efficient for large datasets",
    "Widely used in real-world applications"
  ],

  disadvantages: [
    "Worst-case O(n²) if poor pivot is chosen",
    "Not a stable sorting algorithm",
    "Recursive implementation may cause stack overflow for very large inputs"
  ],

  code: {

    Java: `import java.util.*;

public class QuickSort {

    static int partition(int[] arr, int low, int high) {

        int pivot = arr[high];
        int i = low - 1;

        for(int j = low; j < high; j++) {

            if(arr[j] < pivot) {

                i++;

                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;

            }

        }

        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;

        return i + 1;

    }

    static void quickSort(int[] arr, int low, int high) {

        if(low < high) {

            int pi = partition(arr, low, high);

            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);

        }

    }

    public static void main(String[] args) {

        int[] arr = {10,7,8,9,1,5};

        quickSort(arr,0,arr.length-1);

        System.out.println("Sorted Array:");

        for(int num : arr)
            System.out.print(num + " ");

    }

}`,

    C: `#include <stdio.h>

int partition(int arr[], int low, int high){

    int pivot = arr[high];
    int i = low - 1;

    for(int j = low; j < high; j++){

        if(arr[j] < pivot){

            i++;

            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;

        }

    }

    int temp = arr[i+1];
    arr[i+1] = arr[high];
    arr[high] = temp;

    return i+1;

}

void quickSort(int arr[], int low, int high){

    if(low < high){

        int pi = partition(arr, low, high);

        quickSort(arr, low, pi-1);
        quickSort(arr, pi+1, high);

    }

}

int main(){

    int arr[]={10,7,8,9,1,5};

    int n=sizeof(arr)/sizeof(arr[0]);

    quickSort(arr,0,n-1);

    printf("Sorted Array:\\n");

    for(int i=0;i<n;i++)
        printf("%d ",arr[i]);

    return 0;

}`,

    "C++": `#include <iostream>
using namespace std;

int partition(int arr[], int low, int high){

    int pivot = arr[high];
    int i = low - 1;

    for(int j = low; j < high; j++){

        if(arr[j] < pivot){

            i++;
            swap(arr[i], arr[j]);

        }

    }

    swap(arr[i+1], arr[high]);

    return i+1;

}

void quickSort(int arr[], int low, int high){

    if(low < high){

        int pi = partition(arr, low, high);

        quickSort(arr, low, pi-1);
        quickSort(arr, pi+1, high);

    }

}

int main(){

    int arr[]={10,7,8,9,1,5};

    int n=sizeof(arr)/sizeof(arr[0]);

    quickSort(arr,0,n-1);

    cout<<"Sorted Array"<<endl;

    for(int i=0;i<n;i++)
        cout<<arr[i]<<" ";

    return 0;

}`,

    Python: `def partition(arr, low, high):

    pivot = arr[high]
    i = low - 1

    for j in range(low, high):

        if arr[j] < pivot:

            i += 1
            arr[i], arr[j] = arr[j], arr[i]

    arr[i+1], arr[high] = arr[high], arr[i+1]

    return i + 1


def quick_sort(arr, low, high):

    if low < high:

        pi = partition(arr, low, high)

        quick_sort(arr, low, pi-1)
        quick_sort(arr, pi+1, high)


arr = [10,7,8,9,1,5]

quick_sort(arr, 0, len(arr)-1)

print("Sorted Array:")

print(arr)`
  }
},
{
  name: "Heap Sort",

  tagline: "Efficient comparison-based sorting using a Binary Heap.",

  best: "O(n log n)",

  average: "O(n log n)",

  worst: "O(n log n)",

  space: "O(1)",

  stable: "No",

  inplace: "Yes",

  description:
    "Heap Sort builds a Max Heap from the input array and repeatedly swaps the root (largest element) with the last element, reducing the heap size until the array is sorted.",

  advantages: [
    "Guaranteed O(n log n) time complexity",
    "In-place sorting algorithm",
    "No extra memory required",
    "Suitable for large datasets",
    "More predictable performance than Quick Sort"
  ],

  disadvantages: [
    "Not a stable sorting algorithm",
    "Slower than Quick Sort in practice",
    "More complex implementation than Bubble or Selection Sort"
  ],

  code: {

    Java: `import java.util.*;

public class HeapSort {

    static void heapify(int[] arr, int n, int i) {

        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if(left < n && arr[left] > arr[largest])
            largest = left;

        if(right < n && arr[right] > arr[largest])
            largest = right;

        if(largest != i) {

            int temp = arr[i];
            arr[i] = arr[largest];
            arr[largest] = temp;

            heapify(arr, n, largest);
        }
    }

    static void heapSort(int[] arr) {

        int n = arr.length;

        for(int i = n / 2 - 1; i >= 0; i--)
            heapify(arr, n, i);

        for(int i = n - 1; i > 0; i--) {

            int temp = arr[0];
            arr[0] = arr[i];
            arr[i] = temp;

            heapify(arr, i, 0);
        }
    }

    public static void main(String[] args) {

        int[] arr = {12,11,13,5,6,7};

        heapSort(arr);

        System.out.println("Sorted Array:");

        for(int num : arr)
            System.out.print(num + " ");
    }

}`,

    C: `#include <stdio.h>

void heapify(int arr[], int n, int i){

    int largest = i;
    int left = 2*i + 1;
    int right = 2*i + 2;

    if(left < n && arr[left] > arr[largest])
        largest = left;

    if(right < n && arr[right] > arr[largest])
        largest = right;

    if(largest != i){

        int temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;

        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n){

    for(int i=n/2-1;i>=0;i--)
        heapify(arr,n,i);

    for(int i=n-1;i>0;i--){

        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;

        heapify(arr,i,0);
    }
}

int main(){

    int arr[]={12,11,13,5,6,7};

    int n=sizeof(arr)/sizeof(arr[0]);

    heapSort(arr,n);

    printf("Sorted Array:\\n");

    for(int i=0;i<n;i++)
        printf("%d ",arr[i]);

    return 0;
}`,

    "C++": `#include <iostream>
using namespace std;

void heapify(int arr[], int n, int i){

    int largest = i;
    int left = 2*i + 1;
    int right = 2*i + 2;

    if(left < n && arr[left] > arr[largest])
        largest = left;

    if(right < n && arr[right] > arr[largest])
        largest = right;

    if(largest != i){

        swap(arr[i], arr[largest]);

        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n){

    for(int i=n/2-1;i>=0;i--)
        heapify(arr,n,i);

    for(int i=n-1;i>0;i--){

        swap(arr[0], arr[i]);

        heapify(arr,i,0);
    }
}

int main(){

    int arr[]={12,11,13,5,6,7};

    int n=sizeof(arr)/sizeof(arr[0]);

    heapSort(arr,n);

    cout<<"Sorted Array"<<endl;

    for(int i=0;i<n;i++)
        cout<<arr[i]<<" ";

    return 0;
}`,

    Python: `def heapify(arr, n, i):

    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] > arr[largest]:
        largest = left

    if right < n and arr[right] > arr[largest]:
        largest = right

    if largest != i:

        arr[i], arr[largest] = arr[largest], arr[i]

        heapify(arr, n, largest)


def heap_sort(arr):

    n = len(arr)

    for i in range(n//2-1, -1, -1):
        heapify(arr, n, i)

    for i in range(n-1, 0, -1):

        arr[0], arr[i] = arr[i], arr[0]

        heapify(arr, i, 0)


arr = [12,11,13,5,6,7]

heap_sort(arr)

print("Sorted Array:")

print(arr)`
  }
}
];