// creating the react virtual dom
const container = document.getElementById("root");

const root = ReactDOM.createRoot(container);

const h2 = React.createElement("h2",{ style: { color: "red", backgroundColor: "cyan" } },"welcome to react");

root.render(h2);
