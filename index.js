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
const cont = document.getElementById('container');

const loader = document.createElement('h2');
container.appendChild(loader);

function ping() {

    loader.innerHTML = '<span style="color:blue">Loading Data...</span>';

    setTimeout(() => {

        try {
            const h1 = document.createElement('h1');
            h1.innerText = 'Welcome to the DOM';

            const img = document.createElement('img');

            img.src = 'https://s3.me-central-1.amazonaws.com/com.insurancemarket.wp/2024/06/image-125-40.jpg';
            img.setAttribute('height', 200);
            img.setAttribute('width', 200);

            cont.appendChild(h1);
            cont.appendChild(img);

            loader.remove();

        } catch (e) {
            loader.innerHTML = '<span style="color:red">Data failed to load</span>';
        }

    }, 1000);

    button.style.display = "none";
}
button.addEventListener('click',ping)