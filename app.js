// let btns = document.querySelectorAll('button')

// for(btn of btns){
//     btn.onclick = sayHello; // this is not function execution it is just assigning the name of function

//     btn.onmouseenter=function(){
//         console.log('You scrolled a button')
//     };

// }
// console.dir(btn)

// // btn.onclick =function(){
// //     alert("button was clicked")
// // }


// function sayHello(){
//     alert("hello")
// }
    // btn.onclick = sayHello





    // >>>>>>>>>>>>>>>>>>>>>>>EventListner

// let btns = document.querySelectorAll('button')

// for(btn of btns){
  
//     // btn.addEventListener('click' , sayHello);
//     // btn.addEventListener('click' , sayName);
//     btn.addEventListener('dblclick' , function(){
//         console.log('yoou double clicked a button')
//     });

// }

// function sayHello(){
//     alert("hello")
// }

// function sayName(){
//     alert("Alpha")
// }






// >>>>>>>>>>>>>>>>>>>>>>>>>....Activity


let btn = document.querySelector("button");

btn.addEventListener('click', function () {
    let h3 = document.querySelector('h3');
    let randomColor = getrandomColor();
    h3.innerText = randomColor;

    let div = document.querySelector('div');
    div.style.backgroundColor = randomColor;

    console.log('color updated');
});

function getrandomColor() {
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);

    let color = `rgb(${red},${green},${blue})`;  // ✅ corrected
    return color;
}
