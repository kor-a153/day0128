// 1~10까지
// 20~30까지
// 50~60까지 
// 각각 들어가있는 배열을 만들고,
// 3개의 배열을 스프레드 문법으로 합치기

const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const arr2 = [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
const arr3 = [50, 51, 52, 53, 54, 55, 56, 57, 58, 59 ,60]

const arr4 = [...arr1,...arr2,...arr3]

console.log(arr4)

//concat은 배열의 메서드니까 쓸 수 있음.
const arr5 = arr1.concat(arr2).concat(arr3) // 뒤에 함수를 붙이는 것.

console.log(arr5)

