let size = 200;
let arr = new Array(size);
const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
let steps = [];
let currentStep = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function recordStep() {
  steps.push([...arr]);
}

function merge(arr, left, mid, right) {
  const n1 = mid - left + 1;
  const n2 = right - mid;
  const L = new Array(n1);
  const R = new Array(n2);

  for (let i = 0; i < n1; i++) L[i] = arr[left + i];
  for (let j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

  let i = 0,
    j = 0,
    k = left;

  while (i < n1 && j < n2) {
    if (L[i] <= R[j]) arr[k++] = L[i++];
    else arr[k++] = R[j++];
    recordStep();
  }

  while (i < n1) {
    arr[k++] = L[i++];
    recordStep();
  }

  while (j < n2) {
    arr[k++] = R[j++];
    recordStep();
  }
}

function mergeSort(arr, left, right) {
  if (left >= right) return;
  let mid = Math.floor((left + right) / 2);
  mergeSort(arr, left, mid);
  mergeSort(arr, mid + 1, right);
  merge(arr, left, mid, right);
}

function init() {
  for (let i = 0; i < size; i++) {
    arr[i] = Math.floor(Math.random() * 1000) + 1;
  }
  recordStep();
}

function visualize(arrayState) {
  context.clearRect(0, 0, canvas.width, canvas.height);
  let aspectRatioX = canvas.width / size;
  let maxVal = Math.max(...arrayState);
  let aspectRatioY = canvas.height / maxVal;

  for (let i = 0; i < size; i++) {
    let barHeight = arrayState[i] * aspectRatioY;
    context.fillStyle = "blue";
    context.fillRect(
      i * aspectRatioX,
      canvas.height - barHeight,
      aspectRatioX,
      barHeight
    );
  }
}

function animate() {
  if (currentStep < steps.length) {
    visualize(steps[currentStep]);
    currentStep++;
    setTimeout(animate, 20);
  }
}

init();
mergeSort(arr, 0, size - 1);
console.log(arr);
animate();
