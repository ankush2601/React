// const element1 = React.createElement('h1',{id:'first', className:'Rahul', style:{backgroundColor:'blue', fontSize:'30px', color:'white'}}, "Hello World");
// const element2 = React.createElement('h1',{id:'second', className:'Rahul', style:{backgroundColor:'green', fontSize:'30px', color:'white'}}, "aur sabhi log kaise ho");

// const div1 = React.createElement('div',{},[element1,element2]);

// const ReactRoot = ReactDOM.createRoot(document.getElementById('root'));
// ReactRoot.render(div1);

// console.log(typeof ReactRoot);
//Bundler:Webpack,vite,parcel

// Optimize Code
// Comment:hta do, space hata do
// some code is written in such a way that is  unused
// react and react-dom (kuch portion use kar rah hu)



const element = React.createElement("h1",{},"Hello Coder Army");

//ReactDom.render(element,document.getElementById('root'));
//element : 50 card pade huye hai

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(element);