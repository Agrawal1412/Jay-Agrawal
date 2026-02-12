//1, 2, 3, 4, 5, 6 -- [1, 6]
//random() - provide you a number randomly between 0 and 1, excluding 0 and 1 (0.1 - 0.9).

// 0.1 * 10 = 1.0 = floor(1.0) = 1
// 0.55 * 10 = 5.5 = floor(5.5) = 5
// 0.9 * 10 = 9.0 = floor(9.0) = 9

// 0.1 * 6 = 0.6 = 0 + 1 = 1
// 0.5 * 6 = 3.0 = 3 + 1 = 4
// 0.9 * 6 = 5.4 = 5 + 1 = 6
//Rule--
//[m,n]
//multiply by (n - m + 1)
//Take floor of the result and add 1

var list = document.querySelectorAll('img');
// list[0] -- img of user 1
// list[1] -- img of user 2

const first = Math.floor(Math.random()*6) + 1; // -ex: 2
const imageFirst =  'assets/dice' + first + '.png';
list[0].setAttribute('src', imageFirst);

const second = Math.floor(Math.random()*6) + 1; // -ex: 2
const imageSecond =  'assets/dice' + second + '.png';
list[1].setAttribute('src', imageSecond);

if (first > second) {
    document.querySelector('h1').innerHTML = "The Winner is User 1";
} else if (second > first) {
    document.querySelector('h1').innerHTML = "The Winner is User 2"; 
} else {
    document.querySelector('h1').innerHTML = "It's a tie/draw";
}