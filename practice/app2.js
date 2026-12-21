//if＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿
let val = 26;
console.log(val >= 20);
console.log(val === '26');
console.log(val == '26');
console.log('hello' === 'world');

//if文

let numVal = 8;
let strVal = 'ああああ'

console.log(numVal === 0 || strVal === 'ああああ')
//↑どっちかがあってた場合、T。どっちも一致していないとF
//かつ　は　＆＆

let userA = '到着';
let userB = '不在';

if (userA === '到着' && userB === '到着') {
  console.log('全員揃ったので出発します。');
}
//駄目だった場合
else {
  console.log('揃っていないため、出発できません。');
}


//for文＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log(sum);
//↑[]の中身が順番になって足されていく。1～10全て足されているので答えは55。


