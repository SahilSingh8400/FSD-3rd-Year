// console.log("hello")

// const sum=(a,b) =>{
//     return ((Math.sqrt(a))+Math.sqrt(b))
// }

// console.log(sum(9,9));

// (()=>{
//     console.log("hell")
// })();

// var a=23
// if(a>20){
//     let a=40;
//     console.log("value of a inside block ="+a)
// }
// console.log("calue outside a blok="+a);

// function msgwithsum(clbk,msg){
//     const result=clbk(40,50);
//     console.log("hii,"+msg+"your result is="+result)
// }

// msgwithsum(sum,"Sahil");

// function login(error,msg){
//     if(error){
//         console.log("Error is :"+error);
//     }else{
//         console.log(msg)
//     }
// }

// function loginhandler(username,password,clbk){
//     if(username=="sahilsingh8400" && password=="12451")
//         clbk(null,"login success")
//     else{
//         clbk("username or passord is wrong",null)
//     }
// }

// loginhandler("sahilsingh8400","12451",login)

// console.log("one");
// for (i = 0; i < 1000; i++) {
//   //loops are synchronized
//   console.log("i=" + i);
// }
// // setTimeout(()=>(console.log("two")),1000)
// console.log("three");

const button = document.getElementById('btn');
const resume = document.getElementById('resume');


const loader = document.createElement('h2');
resume.appendChild(loader);

function ping() {
    try {
        loader.innerText = '<h2 style=color:blue></h2>'

        resume.innerHTML = `
            <h2>Hello, my name is Sahil Singh</h2>
            My college name is ABES EC<br>
            Phone no. = 8400155388<br>
            Email id = sahilsingh84007@gmail.com<br>
        `;
    } catch (e) {
        loader.innerText = "<h2 style=color:red>Data failed to load</h2>";
    } finally {
        loader.innerText = "";
    }
    button.style.display="none";
}

button.addEventListener('click', ping);