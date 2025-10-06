const number = 3999;

const ref = [
    ['I', 1],
    ['II', 2],
    ['III', 3],
    ['IV', 4],
    ['V', 5],
    ['VI', 6],
    ['VII', 7],
    ['VIII', 8],
    ['IX', 9],
    ['X', 10],
    ['XX', 20],
    ['XXX', 30],
    ['XL', 40],
    ['L', 50],
    ['LX', 60],
    ['LXX', 70],
    ['LXXX', 80],
    ['XC', 90],
    ['C', 100],
    ['CC', 200],
    ['CCC', 300],
    ['CD', 400],
    ['D', 500],
    ['DC', 600],
    ['DCC', 700],
    ['DCCC', 800],
    ['CM', 900],
    ['M', 1000],
    ['MM', 2000],
    ['MMM', 3000]
];

const split = String(number).split("");

if (split.length === 1) {
    const firstNumber = ref.find((element) => element[1] === (parseInt(split[0])));
    const combine = firstNumber[0];
    console.log(combine);
}else if (split.length === 2) {
    const firstNumber = ref.find((element) => element[1] === (parseInt(split[0] * 10)));
    const secondNumber = ref.find((element) => element[1] === (parseInt(split[1] * 1)));
    const combineFirst = firstNumber[0] + secondNumber[0];
    console.log(combineFirst);
}else if (split.length === 3) {
    const firstNumber = ref.find((element) => element[1] === (parseInt(split[0] * 100)));
    const secondNumber = ref.find((element) => element[1] === (parseInt(split[1] * 10)));
    const thirdNumber = ref.find((element) => element[1] === (parseInt(split[2] * 1)));
    const combine = firstNumber[0] + secondNumber[0] + thirdNumber[0];
    console.log(combine);
}else if (split.length === 4) {
    const firstNumber = ref.find((element) => element[1] === (parseInt(split[0] * 1000)));
    const secondNumber = ref.find((element) => element[1] === (parseInt(split[1] * 100)));
    const thirdNumber = ref.find((element) => element[1] === (parseInt(split[2] * 10)));
    const fourthNumber = ref.find((element) => element[1] === (parseInt(split[3] * 1)));
    const combine = firstNumber[0] + secondNumber[0] + thirdNumber[0] + fourthNumber[0];
    console.log(combine);
}