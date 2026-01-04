const buttonsE1 = document.querySelectorAll("button");
const inputFieldE1 = document.getElementById("input");

let outputTime;



for(let i=0; i< buttonsE1.length; i++){
    buttonsE1[i].addEventListener("click", () =>{
        const buttonValue = buttonsE1[i].textContent;
        if(buttonValue === "C"){
            clearContent();
        }else if(buttonValue === "="){
            calculateOutput();
        }else{
            appendValue(buttonValue);
        }
    });
}
function clearContent() {
    inputFieldE1.value = "";
}

function calculateOutput(){
    inputFieldE1.value = eval(inputFieldE1.value);
    clearTimeout(outputTime);
        outputTime = setTimeout(() => {
           inputFieldE1.value ="";
            
        }, 5000);
}


function appendValue(buttonValue){
    inputFieldE1.value += buttonValue;
}

