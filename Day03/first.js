const element2 = React.createElement("h1",{id:'second', className:'Rahul',style:{backgroundColor:'pink',color:'white',fontSize:'30px',}},"aur sabhi kaise ho");
const element1 = React.createElement("h1",{id:'first', className:'Rahul',style:{backgroundColor:'blue',color:'white',fontSize:'30px',}},"Hello Coders kaise ho");

const div1 = React.createElement('div',{},[element1,element2]);


const root = ReactDOM.createRoot(document.getElementById('root'));

//React root container: is 
// root.render(element1);
// root.render(element2);
root.render(div1);

// inside the root div make another div that has two h1 along with some text




<div>
    <div>
        <h1>kaise ho ji</h1>
    </div>
</div>