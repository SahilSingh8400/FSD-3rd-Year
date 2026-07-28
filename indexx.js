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

function login(error,msg){
    if(error){
        console.log("Error is :"+error);
    }else{
        console.log(msg)
    }
}

function loginhandler(username,password,clbk){
    if(username=="sahilsingh8400" && password=="12451")
        clbk(null,"login success")
    else{
        clbk("username or passord is wrong",null)
    }
}

loginhandler("sahilsingh8400","12451",login)