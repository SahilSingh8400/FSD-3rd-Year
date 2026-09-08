// creating the react virtual dom
const container = document.getElementById("root");

const root = ReactDOM.createRoot(container);

const h2 = React.createElement("h2",{ style: { color: "red", backgroundColor: "cyan" } },"welcome to react");
const h1=React.createElement("h1",{style:{color:'blue'}},"ABES ENGINEERING COLLEGE")
const img=React.createElement("img",{src:"https://s3.me-central-1.amazonaws.com/com.insurancemarket.wp/2024/06/image-125-40.jpg",style:{height:'200px',width:'500px'}})

const div=React.createElement('div',{style:{border:'2px solid'}},h2,h1,img);

const h21=<h2>hello world</h2>
root.render(div);