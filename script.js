const add =(a,b) => a+b;
const subtract =(a,b) => a-b;
const multiply =(a,b) => a*b;
const divide =(a,b) => {
    if (b==0){
        return "Error: Division by zero";
    }else{
        return a/b;
    }
};

const num1 =document.getElementById ("num1");
const num2 = document.getElementById ("num2");
const addBtn =document.getElementById ("addBtn");
const subtractBtn =document.getElementById ("subtractBtn");
const multiplyBtn =document.getElementById ("multiplyBtn");
const divideBtn =document.getElementById("divideBtn");
const result =document.getElementById ("result");

addBtn.addEventListener ('click',()=>{
    let x = parseInt (num1.value)
    let y = parseInt(num2.value)
    result.textContent = `Result: ${add (x,y)}`;
});

subtractBtn.addEventListener('click',() =>{
    let x = parseInt (num1.value);
    let y = parseInt (num2.value);
    result.textContent = `Result: ${subtract(x,y)}`;
});

multiplyBtn.addEventListener ('click',()=>{
    let x = parseInt (num1.value)
    let y = parseInt(num2.value)
    result.textContent = `Result: ${multiply (x,y)}`;
});

divideBtn.addEventListener ('click',()=>{
    let x = parseInt (num1.value)
    let y = parseInt(num2.value)
    result.textContent = `Result: ${divide (x,y)}`;
});
