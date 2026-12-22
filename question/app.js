let title = ['-Q1-','-Q2-','-Q3-','-Q4-','-Q5-','-Q6-','-Q7-','-Q8-','-Q9-','-Q10-']


//Q1変数１
console.log(title[0]);

let nickname = 'みずあや';
let age = '23'
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');
//=は代入します。という

//Q2配列
console.log(title[1]);

let languages = ['JavaScript','PHP', 'Ruby', 'Python', 'Go'];
let templateText = `私の好きな言語は${languages[1]}です。次は${languages[3]}を勉強してみたいです。`;
//テンプレートリテラルはバッククォートを使用
console.log(templateText);

/*
let languages = ['JavaScript','PHP', 'Ruby', 'Python', 'Go'];
console.log('私の好きな言語は'+languages[0]+'です。次は'+languages[3]+'を勉強してみたいです。');
コンソール
*/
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

console.log(agenum/3);

//Q6関数
//無名関数（ラムダ式）とは、名前を付けずにその場で定義して使える関数のこと
console.log(title[5]);

function sayHello() {
  console.log('Hello');
}

sayHello();

const sayWorld = function() { // 名前のない関数（無名関数）を変数define2に代入
  console.log('World');
}
sayWorld();
//constの方がスタンダード



//Q7 メソッド
console.log(title[6]);

user.birthday = '2000-09-27';

user.Hello = function() {
  return 'Hello!';
}

console.log(user.Hello());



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
console.log('5を3で割った余りは'+remainder(5,3)+'です。');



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



//応用編
let exs = ['-ex1-','-ex2-','-ex3-','-ex4-','-ex5-']


//Q1標準組み込みオブジェクト
console.log(exs[0]);

let random = Math.floor(Math.random()*10);
console.log('random => ', random);

/*
floor	床	切り捨て（小さい方へ）	3	-4
ceil	天井	切り上げ（大きい方へ）	4	-3
round	丸める	四捨五入（最も近い整数へ）	4	-4（言語による）

let random = Math.random()*10;
console.log('random => ', random);
*/

//Q2コールバック関数
//その1
function sayHello() {
  console.log('Hello World!');
}
setTimeout(sayHello, 3000);
//1000mm秒千単位

console.log(exs[1]+'その2');
//その2

function printName(firstName, formatter) {
  console.log(formatter(firstName));
}

const addIntro = (name) => '私の名前は' + name + 'です。';
printName('清水', addIntro);


//Q3
console.log(exs[2]);

let num = 8;

if (num > 0) {
  console.log('num is greater than 0');
} else if (num < 0) {
  console.log('num is less than 0');
} else {
  console.log('num is 0');
}


//Q4
console.log(exs[3]);

let numbers = [];
for (let i = 0; i <= 99; i++) {
  //小なりは９９以下 
   numbers.push(i);
}
console.log(numbers); 

//Q5
console.log(exs[4]);

let mixed = [4, '2', 5, '8', '9', 0, 1,'うさぎ']
for (let i = 0; i <= 7; i++) {
let number = typeof mixed[i] === 'number' ? (mixed[i] % 2 === 0 ? 'even' : 'odd') : 'not number';
console.log(number,i);
}
//typeofは変数の型を調べたい場合に使用
//numbers.push(i) は、「numbers という配列（データの箱）の一番後ろに、変数 i の値を追加する」 という処理


/*
let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i <= 6; i++) {
  if ( i / 2 ) {
    console.log('even');
     }else if (false) {
     console.log('odd');
       } else {
       console.log('not number');
}
}
*/

/*Number であり偶数の時は even
Number であり奇数の時は odd
Number 以外の時は not number */



console.log(exs[1]+'その1');