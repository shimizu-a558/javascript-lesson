//alert('Hello World!'); ブラウザの通知
console.log('Hello World!');
//console.log('1つ目の値', '2つ目の値'); 今取り扱っているデータに何が入っているかを確認

let text = 'JavaScriptの練習';//let　変数
console.log(text);


// 以下を追記
text = 'JavaScriptをマスターした';
console.log(text);

// 処理①
let longText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
console.log(longText);
console.log(longText);
console.log(longText);


// 処理②
console.log(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
);
console.log(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
);
console.log(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
);

let age = 23;
console.log(age);

let testText;
console.log(testText); // => undefined

//let は再定義ができないので注意
let again = '定義しました';
again = '再代入はできます';
//let again = '再定義します'; // Uncaught SyntaxError: Identifier 'again' has already been declared
//エラー


//let 以外の変数宣言
/*
const constant = 'これは定数です';
constant = '再代入できません。'; // Uncaught TypeError: Assignment to constant variable.というエラーが出る
*/

//データ型（文字列）
let string = 'JavaScriptの練習';
console.log(string);

let single = '文字列型です';
console.log(single);

let double = '英語だとstringといいます。';
console.log(double);

console.log('elephant'); // => elephant が出力される

//文字列の連結
let name = 'ジョニー';
let greet = '私は' + name + '！';
console.log(greet);

//テンプレートリテラル
let template = 'テンプレートリテラル'; // ※ これは文字列
let templateText = `これが${template}です。
${template}は改行もできます。`; // これはテンプレートリテラル
console.log(templateText);

//数値型(number 型)
let num = 10;
console.log(num);

let numTen = 10;
let strTen = '10'; // 追記
console.log(numTen, strTen); // 値を追加

let minus = -10;
let decimal = 1.1;
console.log(minus, decimal);

//計算まとめ___________________________________________________
let num1 = 25;
let num2 = 2;

console.log(num1 + num2);
console.log(num1 - num2); // - に変更
console.log(num1 * num2); // * に変更
console.log(num1 / num2); // / に変更

//_________________________________________
let number = 5;
number += 3; // number = number + 3と同じ
console.log(number);
// 以下を追記
number -= 1; // number = number - 1と同じ
console.log(number);
number *= 5; // number = number * 5と同じ
console.log(number);
number /= 7; // number = number / 7と同じ
console.log(number);
//___________________________________________
number = num1 + 3;
console.log(number);//上の数字の値に追加して計算
number += 3; // number = number + 3と同じ
console.log(number);

//インクリメント
number++
console.log(number);

//あまりの割り算
let bigNum = 25;
let smallNum = 2;

console.log(bigNum % smallNum); // 25 / 2 = 12 あまり 1 なので1が表示される

//累乗version　25と2なので25×25
console.log(bigNum ** smallNum); // 25の2乗なので、25 * 25となり、625が表示される

//注意点　クォートで囲っていると強制的に文字列になる＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿
let stringNum1 = '25';
let stringNum2 = '2';
console.log(stringNum1 + stringNum2); //252と表示
//これは、「文字列 + 数値」でも同じようになります
let stringNum = '25';
let numberNum = 2;
console.log(stringNum + numberNum); // => 252

//配列型＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿
let name1 = 'John';
let name2 = 'Bob';
let name3 = 'Michael';
let name4 = 'Emma';

//↓

let names = ['John', 'Bob', 'Michael', 'Emma'];
console.log(names);

let empties = []; // 空の配列が変数emptiesに代入されている

//インデックス　配列の変数名×[配列の順番]
//let names = ['John', 'Bob', 'Michael', 'Emma'];
console.log('names[0] => ', names[0]);
console.log('names[1] => ', names[1]);
console.log('names[2] => ', names[2]);
console.log('names[3] => ', names[3]);
console.log('names.length => ', names.length);
//（'名前',（表示名）配列の裏の値）


//オブジェクト型＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿
//let John = ['John', '26', 'A', 'card'];　これに情報を追加

let John = {
  name: 'John', // key（キー）: value（バリュー）
  age: 26,
  bloodType: 'A',
  favorite: 'card',
  //タイプ：'情報',
};

console.log(John.bloodType); // => A
//        （変数.タイプ）;= 情報が表示
//情報を後から情報追加可能
let Andy = {};

Andy.name = 'Andy';
Andy.age = 19;
Andy.bloodType = 'B';
Andy.favorite = 'sweets';

console.log(Andy.bloodType);

//配列とオブジェクトの使い分け_____
let fruits = ['apple', 'banana', 'grape'];

let apple = {
  color: 'red',
  shape: 'round',
  taste: 'wonderful',
};
let vehicles = [
  { name: 'car', color: 'red', speed: 'normal' },
  { name: 'train', color: 'green', speed: 'fast' },//取り出す
  { name: 'airplane', color: 'grey', speed: 'faster' },
];

console.log(vehicles[2]);
//______________________________________________________________________

//データ型の確認
let one = '1';
let two = 2;

console.log('one →', typeof one, one); // one → string 1
console.log('two →', typeof two, two); // one → number 2







//関数＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿
let title = '_____________関数について_______________'
console.log(title);

let radius = 2;
let circle = radius * radius * 3.14;
console.log('円の面積は' + circle + 'です');
//2×2×3.14

function getArea() {
  let radius = 2;
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}

/*
function 関数名() {
  処理の内容
}
*/

function getArea() {
  let radius = 2;
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}

getArea();   // ←これが関数の呼び出し


function getArea() {
  let radius = 2;
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}

getArea();
getArea();
getArea();


function getArea() {
  let radius = 5;
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}

getArea();

/*
___________________________________
定義
function 関数名(引数) {
  処理の内容
}


関数名(引数)
___________________________________

引数の使用
function getArea(radius) {
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}

getArea(5);5×5×3.14　(radius)は5を引き渡される
*/

//function getArea(5) { 　文法エラー
// let circle = 5 * 5 * 3.14; // ← radiusには5が入っているので実質こうなる
function getArea(radius) {
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}

getArea(5);
getArea(6);
getArea(10);


function sample(ary1,ary2,arg3){
    
}
sample('1,2,3')


//返り値＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿
function getArea(radius) {
  let circle = radius * radius * 3.14;
  return circle;
}

console.log('円の面積は' + getArea(5) + 'です');
console.log('この円の面積はなんと' + getArea(10) + 'でござんす');

//コード+計算式以外を含める場合
function getArea(radius) {
  let circle = radius * radius * 3.14;
  return circle;

  console.log('ここはreturnよりも後ろの処理です。');
}

getArea(5);

//返り値の分岐処理動作
function devide(x, y) {
  // 数学的に0で割ることはできないので、その条件の時だけ処理を止める
  if (y === 0) {
    return;
  }
  return x / y;
}

//コールバック
//無名関数version

function doFunc(callback) {
  console.log('doFuncが呼び出されました');
  callback();
}

doFunc(function() {
  console.log('コールバック関数が呼び出されました');
});

// 名前付き関数
function doFunc(callback) {
  console.log('doFuncが呼び出されました');
  callback();
}

function output() {
  console.log('コールバック関数が呼び出されました');
}

doFunc(output)  



//オブジェクトに関数を持たせる
let ALEN = {
  name: 'John',  // key（キー）: value（バリュー）
  age: 26,
  bloodType: 'A',
  favorite: 'card',
  sing: function() {
    console.log('LA~LA~LA~~~♪');
  }
};

John.sing();  // 追記