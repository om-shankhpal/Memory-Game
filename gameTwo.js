const card = [
    {
        name:"avocado",
        img: "images/avocado.png",
    },
    {
        name:"apple",
        img: "images/apple.png",
    },
    {
        name:"grapes",
        img: "images/grapes.png",
    },
    {
        name:"mango",
        img: "images/mango.png",
    },
    {
        name:"pineapple",
        img: "images/pineapple.png",
    },
    {
        name:"pumpkin",
        img: "images/pumpkin.png",
    },
    {
        name:"strawberry",
        img: "images/strawberry.png",
    },
    {
        name:"watermelon",
        img: "images/watermelon.png",
    },
     {
        name:"avocado",
        img: "images/avocado.png",
    },
    {
        name:"apple",
        img: "images/apple.png",
    },
    {
        name:"grapes",
        img: "images/grapes.png",
    },
    {
        name:"mango",
        img: "images/mango.png",
    },
    {
        name:"pineapple",
        img: "images/pineapple.png",
    },
    {
        name:"pumpkin",
        img: "images/pumpkin.png",
    },
    {
        name:"strawberry",
        img: "images/strawberry.png",
    },
    {
        name:"watermelon",
        img: "images/watermelon.png",
    }
]

card.sort(() => 0.5 - Math.random());
console.log(card);
const grid = document.querySelector("#grid");
let cardChosen = [];
let elemArray = [];
const cardsWon = [];
function createBoard(){
    for(let i=0;i<card.length;i++){
        const elem = document.createElement("img");
        elem.setAttribute('src',"images/blank.jpg");
        elem.setAttribute("data-id",i);
        elem.addEventListener("click",flipCard);
        grid.append(elem);
    }
}
createBoard();

function flipCard(){
    let elemId = this.getAttribute("data-id");
    console.log(card[elemId]);
    cardChosen.push(card[elemId].name);
    elemArray.push(elemId);
    console.log(cardChosen);
    this.setAttribute('src',card[elemId].img);
    if (cardChosen.length === 2) {
        setTimeout(checkMatch,500);
    }
}
let n=0;
function checkMatch(){
    const cards = document.querySelectorAll("#grid img");
    let score = document.querySelector("#result");
    if(elemArray[0] == elemArray [1]){
        cards[elemArray[0]].setAttribute('src',"images/blank.jpg");
    }
    else if(cardChosen[0] === cardChosen[1]){
        cards[elemArray[0]].setAttribute('src',"images/background.png");
        cards[elemArray[1]].setAttribute('src',"images/background.png");
        cards[elemArray[0]].removeEventListener("click",flipCard);
        cards[elemArray[1]].removeEventListener("click",flipCard);
        n=n+10;
        score.textContent = `${n}`;
        cardsWon.push(cardChosen);
    }else{
        cards[elemArray[0]].setAttribute('src',"images/blank.jpg");
        cards[elemArray[1]].setAttribute('src',"images/blank.jpg");
    }
    cardChosen = [];
    elemArray = [];
    isEnd();
}
function isEnd(){
    let end = document.querySelector(".end");
    if(cardsWon.length === card.length/2){
        grid.style.display ="none";
        end.style.display = "flex";
    }
}
document.querySelector("#restart").addEventListener("click", () => {
    location.reload();
});
