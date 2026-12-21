let title = ['-Q1-','-Q2-','-Q3-','-Q4-','-Q5-','-Q6-','-Q7-','-Q8-','-Q9-','-Q10-']


//Q1変数１
console.log(title[0]);

let nickname = 'みずあや';
let age = '23'
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');

//Q2配列
console.log(title[1]);

let languages = ['JavaScript','PHP', 'Ruby', 'Python', 'Go'];
console.log('私の好きな言語は'+languages[0]+'です。次は'+languages[3]+'を勉強してみたいです。');

//Q3オブジェクト
console.log(title[2]);

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
//中身（情報）はプロパティ

console.log (user.age)
//オブジェクト場所指定.中身の情報指定


//Q4配列×オブジェクト
console.log(title[3]);

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log (playerList[1].favorites[1])
//[]のなかの[]。


//Q5 四則演算
console.log(title[4]);

let agenum=
(
    playerList[0].age+
    playerList[1].age+
    playerList[2].age
)

console.log(agenum/3)

//Q6関数
//無名関数（ラムダ式）とは、名前を付けずにその場で定義して使える関数のこと
console.log(title[5]);

function sayHello() {
  console.log('Hello');
}

sayHello();

let sayWorld = 'World'
console.log(sayWorld)

//Q7 メソッド
console.log(title[6]);

user.birthday = '2000-09-27',
user.hi = sayHello();

console.log (user.hi)

//sayHello() {console.log('Hello!');}


//Q8 引数
console.log(title[7]);

/*
function num(x,y){
let calc = {
    add : x + y,
    subtract : x - y,
    multiply : x * y,
    divide : x / y,
  };
  return calc;
}

 let calc1 = num(3,4);
 let calc2 = num(20,10);
 let calc3 = num(7,7);
 let calc4 = num(25,5);
 //中身と外見を繋げてあげる
 console.log(calc1.add)//7
 console.log(calc2.subtract)//10
 console.log(calc3.multiply)//49
 console.log(calc4.divide)//5
*/


let calc = {
  add(x, y) {
    console.log(x + y);
  },
  subtract(x, y) {
    console.log(x - y);
  },
  multiply(x, y) {
    console.log(x * y);
  },
  divide(x, y) {
    console.log(x / y);
  }
};
calc.add(3,4);
calc.subtract(20,10);
calc.multiply(7,7);
calc.divide(25,5);


//Q9 返り値
console.log(title[8]);

function remainder(x,y) {
    return x % y
}
console.log('5を3で割った余りは'+remainder(5,3)+'だにょ。');



//Q10 スコープ
console.log(title[9]);
/*
function foo() {
  let x = 1;
}
console.log(x);
*/

/*app.js:151 Uncaught ReferenceError: x is not defined
(anonymous)*/
/*console.log(x); においてコンソールに 1 が出力されることはなく、x is not defined（変数 x が定義されていない）というエラーが出力されます。
その理由を以下 2 つの単語を使用し app.js にコメントアウトで回答してください。

変数xのスコープは関数 foo の中だけに限定されており、関数の外からはxを参照できないためエラーになる。

*/

function foo() {
  let x = 1;
  return x;
}
let x = foo();
console.log(x);
