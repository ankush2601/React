//create element through JS
const styles = {fontSize: '30px', backgroundColor:"blue", color: "white"}



//type of React is object and it has a method called createElement which takes 3 parameters tagName, styles, children
const React = {
    createElement:function(tagName, styles, children){    //tagName = h1, styles = {fontSize: '30px', backgroundColor:"blue", color: "white"}, children = "hello Ankush kaise ho"
        const element = document.createElement(tagName);


        if(typeof children === 'object'){  //if children is an array of elements
            for(let val of children){
                element.append(val);
            }
        }
        else{   //if children is a string
            element.innerHTML = children;
        }


        for(let  key in styles){

            element.style[key] = styles[key];//like this element.style.fontSize = styles.fontSize
        }   

        
        return element;
    }
}



//type of ReactDOM is object and it has a method called render which takes 2 parameters element, root
const ReactDOM = {
    render:function(element, root){
        root.append(element);
    }
}


const header1 = React.createElement('h1', styles, "hello Ankush kaise ho");
const header2 = React.createElement('h2',{backgroundColor:'black',fontSize:'20px',color:'white'}, "kya haal hai aap sabhi log");



// const root = document.getElementById('root');
// root.append(header1);
// root.append(header2);


ReactDOM.render(header1,document.getElementById('root'));
ReactDOM.render(header2,document.getElementById('root'));


// const header1 = React.createElement('h1', styles, 'Hello World');


// const header2 = React.createElement('h2', {backgroundColor: 'black', fontSize: '20px', color: 'white'}, "kaise ho aap sabhi log");


// const root = document.getElementById('root');
// root.append(header1);
// root.append(header2);


//task: 
//unordered list with 3 list items
//HTML
// CSS
//JavaScript


const li1 = React.createElement('li',{},"HTML");
const li2 = React.createElement('li',{},"CSS");
const li3  = React.createElement('li',{},"JavaScript");

const ul = React.createElement('ul',{},[li1,li2,li3]);

ReactDOM.render(ul,document.getElementById('root'));