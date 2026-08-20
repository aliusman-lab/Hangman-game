 const wordDisplay = document.querySelector(".word-display");
 const keyBoardDiv = document.querySelector(".keyboard")
 
 const getRandomWord = ()=>{
    const {word, hint} =wordList[Math.floor(Math.random()*wordList.length)];
    console.log(word);
    document.querySelector(".hint-text b").innerText=hint;
    wordDisplay.innerHTML = word.split("").map(()=>"<li class='letter'></li>").join("");
 }
 
 



for (let index = 97; index < 122; index++) {
    
    const button = document.createElement("button");
    button.innerText = String.fromCharCode(index);
    document.querySelector(".keyboard").appendChild(button);
}
getRandomWord()