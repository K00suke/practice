const button = document.getElementById("btn") // IDが "btn" の要素をHTMLから取得し、button という変数に入れる
const message = document.getElementById("message") // IDが "message" の要素をHTMLから取得し、message という変数に入れる
button.addEventListener("click", () => { // button をクリックしたときに、() => { ... } の中の処理を実行する
    message.textContent = "クリックされました！" // message の内容を "クリックされました！" に変える
})
const plusButton = document.getElementById("increment") // IDが "plus-btn" の要素をHTMLから取得し、plusButton という変数に入れる
const minusButton = document.getElementById("decrement") // IDが "minus-btn" の要素をHTMLから取得し、minusButton という変数に入れる
const resetButton = document.getElementById("reset") // IDが "reset-btn" の要素をHTMLから取得し、resetButton という変数に入れる
plusButton.addEventListener("click", () => { // plusButton をクリックしたときに、() => { ... } の中の処理を実行する
    counter++ // counter の値を1増やす
    counterDisplay.textContent = counter // counterDisplay の内容を counter の値に変える
})
minusButton.addEventListener("click", () => { // minusButton をクリックしたときに、() => { ... } の中の処理を実行する
    counter-- // counter の値を1減らす
    counterDisplay.textContent = counter // counterDisplay の内容を counter の値に変える
})
resetButton.addEventListener("click", () => { // resetButton をクリックしたときに、() => { ... } の中の処理を実行する
    counter = 0 // counter の値を0にする
    counterDisplay.textContent = counter // counterDisplay の内容を counter の値に変える
})

const counterDisplay = document.getElementById("count") // IDが "counter" の要素をHTMLから取得し、counterDisplay という変数に入れる
let counter = 0 // カウンターの初期値を0に設定する