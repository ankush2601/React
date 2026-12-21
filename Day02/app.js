const element1 = React.createElement('h1',{id:'first', className:'Rahul', style:{backgroundColor:'blue', fontSize:'30px', color:'white'}}, "Hello World");
const element2 = React.createElement('h1',{id:'second', className:'Rahul', style:{backgroundColor:'green', fontSize:'30px', color:'white'}}, "aur sabhi log kaise ho");

const div1 = React.createElement('div',{},[element1,element2]);

const ReactRoot = ReactDOM.createRoot(document.getElementById('root'));
ReactRoot.render(div1);


//Bundler:Webpack,vite,parcel

// Optimize Code
// Comment:hta do, space hata do
// some code is written in such a way that is  unused
// react and react-dom (kuch portion use kar rah hu)
