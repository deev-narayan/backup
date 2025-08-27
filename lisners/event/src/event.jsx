 function printHello(){
    console.log("Button Clicked");
 }
 function printHovered(){
    console.log("You hovered");
 }
 function dblClicked(){
    console.log("you double clicked");
 }

 export default function Button(){
    return (
        <div>
            <button onClick={printHello}>Click Me!</button>
            <p onMouseOver={printHovered}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto corrupti ab id. Assumenda earum dicta nam, sed non iure quo eius, explicabo molestias quaerat, quam hic repellendus. Quasi, nostrum consequuntur!
            Quod a excepturi quas at autem dolorem veritatis temporibus illo quo consequuntur assumenda quaerat corporis provident unde et, inventore numquam eius amet, officia esse est? Explicabo quae molestias veniam quaerat?
            Hic corrupti nobis, rerum illo debitis commodi eaque aperiam nulla rem nam dolorem voluptate temporibus odio? Blanditiis aperiam maxime nemo earum officiis libero qui! Vero magnam atque quod necessitatibus maxime.</p>
            <button onDoubleClick={dblClicked}>Double click me!</button>
        </div>
    )
 }