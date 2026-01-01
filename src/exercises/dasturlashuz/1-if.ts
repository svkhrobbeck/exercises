// 1) 10 bilan taqqoslash
export const compareWithTen = (num: number) => {
  if (num > 10) {
    console.log(num + 3);
  } else if (num < 10) {
    console.log(num * 2);
  } else {
    console.log(22);
  }
};

// 2) Butun qism
export const integerPart = (num: number) => {
  const stock = num % 3;
  console.log((num - stock) / 3);
};

// 3) Qoldiqni aniqlash
export const residue = (num: number) => {
  console.log(num % 3);
};

// 4) Juft yoki toq son
export const isEven = (num: number) => {
  const isEven = num % 2 === 0;

  if (isEven) {
    console.log("Juft");
  } else {
    console.log("Toq");
  }
};

// 5) Ikkita sondan kattasi
export const compareTwoNums = (first: number, second: number) => {
  if (first > second) {
    console.log(`katta son ${first}`);
  } else if (second > first) {
    console.log(`katta son ${second}`);
  } else {
    console.log("Voy ular teng");
  }
};

// 6) a,b,c katta son
export const compareThreeNums = (a: number, b: number, c: number) => {
  if (a > b) {
    if (a > c) {
      console.log(`Katta son A: ${a}`);
    } else {
      console.log(`Katta son C: ${c}`);
    }
  } else {
    if (b > c) {
      console.log(`Katta son B: ${b}`);
    } else {
      console.log(`Katta son C: ${c}`);
    }
  }
};

// 7) Musbat vs Manfiy
export const positiveVsNegative = (num: number) => {
  const isPositive = num > 0;
  const isZero = num === 0;

  if (isZero) {
    console.log(num);
  } else if (isPositive) {
    console.log("Musbat");
  } else {
    console.log("Manfiy");
  }
};

// 8) Son 5ga bo'linadimi?
export const isDivisibleByFive = (num: number) => {
  const canBeDivided = num % 5 === 0;

  if (canBeDivided) {
    console.log(true);
  } else {
    console.log(false);
  }
};

// 9) Son 3 va 4ga bo'linadimi?
export const isDivisibleByThreeAndFour = (num: number) => {
  const byThree = num % 3 === 0;
  const byFour = num % 4 === 0;

  if (byThree && byFour) {
    console.log(true);
  } else {
    console.log(false);
  }
};

// 10) Kabisa yili
export const isLeapYear = (year: number) => {
  const byFour = year % 4 === 0;
  const byHundred = year % 100 === 0;
  const byFourHundred = year % 400 === 0;

  if ((byFour && !byHundred) || byFourHundred) {
    console.log(true);
  } else {
    console.log(false);
  }
};

// 11) Berilgan belgi sonmi?
export const isNumber = (char: string) => {
  if (char >= "0" && char <= "9") {
    console.log("son");
  } else {
    console.log("alpha");
  }
};

// 12) Katta yoki kichik harf
export const isLowercase = (char: string) => {
  if (char >= "a" && char <= "z") {
    console.log("lowercase");
  } else if (char >= "A" && char <= "Z") {
    console.log("uppercase");
  } else {
    console.log("nono");
  }
};

// 13) Hafta kuni
export const weekDay = (order: number) => {
  switch (order) {
    case 1:
      console.log("dushanba");
      break;

    case 2:
      console.log("seshanba");
      break;

    case 3:
      console.log("chorshanba");
      break;

    case 4:
      console.log("payshanba");
      break;

    case 5:
      console.log("juma");
      break;

    case 6:
      console.log("shanba");
      break;

    case 7:
      console.log("yakshanba");
      break;

    default:
      console.log("nono");
      break;
  }
};

// 14) Uchburchakning burchaklari
export const triangleAngles = (a: number, b: number, c: number) => {
  const summ = a + b + c;
  const isPositive = a > 0 && b > 0 && c > 0;

  if (summ === 180 && isPositive) {
    console.log(true);
  } else {
    console.log(false);
  }
};

// 15) Uchburchakning tomonlari
export const triangleSides = (a: number, b: number, c: number) => {
  if (a + b > c && a + c > b && b + c > a) {
    console.log(true);
  } else {
    console.log(false);
  }
};

// 16) Uchburchak shakli
export const triangleShape = (a: number, b: number, c: number) => {
  if (a === b && b === c) {
    console.log("equilateral");
  } else if (a === b || b === c || c === a) {
    console.log("isosceles");
  } else {
    console.log("scalene");
  }
};

// 17) Nechtasi musbat
export const howManyPositives = (a: number, b: number, c: number) => {
  let count = 0;

  if (a > 0) {
    count++;
  }

  if (b > 0) {
    count++;
  }

  if (c > 0) {
    count++;
  }

  console.log(count);
};

// 18) Kichik son
export const findMin = (a: number, b: number) => {
  if (a === b) {
    console.log("teng");
  } else if (a < b) {
    console.log(`Kichik son: ${a}`);
  } else {
    console.log(`Kichik son: ${b}`);
  }
};

// 19) O'rtacha qiymat
export const averageValue = (a: number, b: number, c: number) => {
  const summ = a + b + c;
  const stock = summ % 3;
  const avgVal = (summ - stock) / 3;
  console.log(avgVal);
};

// 20) Sonlarni taqqoslab tashlang
export const compareNums = (a: number, b: number, c: number) => {
  const isHigher = c > b && b > a;
  const isLower = c < b && b < a;
  const isBHigh = b > a && b > c;
  const isEqual = a === b && b === c;

  if (isHigher) {
    console.log(1);
  } else if (isLower) {
    console.log(2);
  } else if (isBHigh) {
    console.log(b);
  } else if (isEqual) {
    console.log(5);
  } else {
    console.log(0);
  }
};

// 21) O'zaro teng sonlar
export const areSomeEqual = (a: number, b: number, c: number) => {
  if (a === b) {
    console.log(c);
  } else if (b === c) {
    console.log(a);
  } else if (a === c) {
    console.log(b);
  } else {
    console.log(0);
  }
};

// 22) Sonlar o'qidagi masofa
export const distanceOnNumberLine = (a: number, b: number) => {
  if (a > b) {
    console.log(a - b);
  } else {
    console.log(b - a);
  }
};

// 23) Sonlar o'qidagi a nuqta
export const aPointOnNumberLine = (a: number) => {
  const isPositive = a >= 0;

  if (isPositive) {
    console.log(a);
  } else {
    console.log(a * -1);
  }
};

// 24) Sonlar nechi xonali
export const numberOfDigits = (num: number) => {
  if (num >= 0 && num < 10) {
    console.log(1);
  } else if (num >= 10 && num < 100) {
    console.log(2);
  } else if (num >= 100 && num < 1000) {
    console.log(3);
  } else {
    console.log("Son 1 va 999 o'rtasida bo'lishi kerak");
  }
};

// 25) Barchasi musbatmi
export const areAllPositive = (a: number, b: number, c: number, d: number) => {
  let count = 0;

  if (a > 0) {
    count++;
  }
  if (b > 0) {
    count++;
  }
  if (c > 0) {
    count++;
  }
  if (d > 0) {
    count++;
  }

  if (count === 4) {
    console.log(true);
  } else {
    console.log(false);
  }
};

// 26) 3 ta son
export const threeNums = (a: number, b: number, c: number) => {
  const isEqual = a % 2 === 0 && b % 2 === 0 && c % 2 === 0;
  const isOdd = a % 2 !== 0 && b % 2 !== 0 && c % 2 !== 0;
  const someOdd = a % 2 !== 0 || b % 2 !== 0 || c % 2 !== 0;

  if (isEqual) {
    console.log(2);
  } else if (isOdd) {
    console.log(1);
  } else if (someOdd) {
    console.log(3);
  } else {
    console.log(0);
  }
};

// 27) 2 tasini solishtirish
export const compareTwo = (a: number, b: number, c: number) => {
  if (
    (a % 2 === 0 && b % 2 === 0) ||
    (a % 2 === 0 && c % 2 === 0) ||
    (b % 2 === 0 && c % 2 === 0)
  ) {
    console.log(1);
  } else if (
    (a % 2 === 1 && b % 2 === 1) ||
    (a % 2 === 1 && c % 2 === 1) ||
    (b % 2 === 1 && c % 2 === 1)
  ) {
    console.log(2);
  } else {
    console.log(0);
  }
};

// 28) Son yasash
export const makeNum = (a: number, b: number, c: number) => {
  const areAllPositive = a > 0 && b > 0 && c > 0;

  if (areAllPositive) {
    console.log(a * 100 + b * 10 + c);
  } else {
    console.log(0);
  }
};
