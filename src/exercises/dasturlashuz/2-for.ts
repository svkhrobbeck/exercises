// 1) Sonlar yig'indisi
export const sumOfNums = (num: number) => {
  let sum = 0;

  for (let i = 0; i <= num; i++) {
    sum += i;
  }

  console.log(sum);
};

// 2) Juft sonlar yig'indisi
export const sumOfEvenNums = (a: number) => {
  let sum = 0;

  for (let i = 0; i <= a; i++) {
    if (i % 2 === 0) {
      sum += i;
    }
  }

  console.log(sum);
};

// 3) Toq sonlar yig'indisi
export const sumOfOddNums = (a: number) => {
  let sum = 0;

  for (let i = 0; i <= a; i++) {
    if (i % 2 !== 0) {
      sum += i;
    }
  }

  console.log(sum);
};

// 4) 5ga bo'linadigan sonlar yig'indisi
export const sumOfNumsDivisibleByFive = (a: number) => {
  let sum = 0;

  for (let i = 0; i <= a; i++) {
    if (i % 5 === 0) {
      sum += i;
    }
  }

  console.log(sum);
};

// 5) Juft sonlar soni
export const countOfEvenNums = (a: number) => {
  let count = 0;

  for (let i = 0; i < a; i++) {
    if (i % 2 === 0) {
      count++;
    }
  }

  console.log(count);
};

// 6) a va b sonlar orasidagi sonlar yig'indisi
export const sumOfNumsBetweenAAndB = (a: number, b: number) => {
  let sum = 0;

  for (let i = a; i < b; i++) {
    sum += i;
  }

  console.log(sum);
};

// 7) a va b sonlar orasidagi juft sonlar
export const evenNumbersBetweenAAndB = (a: number, b: number) => {
  let count = 0;

  for (let i = a; i < b; i++) {
    if (i % 2 === 0) {
      count++;
    }
  }

  console.log(count);
};

// 8) a va b sonlar orasida 3ga bo'linadiganlar
export const numsDivisibleByThreeBetweenAAndB = (a: number, b: number) => {
  let sum = 0;
  let count = 0;

  for (let i = a; i < b; i++) {
    if (i % 3 === 0) {
      sum += i;
      count++;
    }
  }

  console.log(`Yig'indi: ${sum}`);
  console.log(`Soni: ${count}`);
};
