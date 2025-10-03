import { useState } from "react";
function App() {
 
  let [color,setColor] = useState('olive');
  
  return (
     <div className="h-screen w-screen duration-200 flex justify-center align-middle inset-x-.5"
      style = {{backgroundColor : color}}>
        <div className="bg-white flex fixed  h-12 align-middle flex-wrap w-180 mx-10 justify-center  rounded-2xl bottom-2">
         <button
          onClick={()=>setColor('green')}  style = {{backgroundColor : 'green'}} className="bottom-12 rounded-2xl w-25 h-10 flex justify-between align-middle mx-2 my-1 px-5.5 py-1.5"> Green </button>
         <button onClick={()=>setColor('pink')} style = {{backgroundColor : 'pink'}}className="bottom-12 rounded-2xl w-25 h-10 flex justify-between align-middle mx-2 px-5.5 py-1.5 my-1"> Pink </button>
         <button  onClick={()=>setColor('red')} style = {{backgroundColor : 'red'}} className="bottom-12 rounded-2xl w-25 h-10 flex justify-between align-middle mx-2 px-5.5 py-1.5 my-1"> Red </button>
         <button onClick={()=>setColor('yellow')} style = {{backgroundColor : 'yellow'}} className="bottom-12 rounded-2xl w-25 h-10 flex justify-between align-middle mx-2 px-5.5 py-1.5 my-1"> Yellow </button>
         <button  onClick={()=>setColor('orange')} style = {{backgroundColor : 'orange'}} className="bottom-12 rounded-2xl w-25 h-10 flex justify-between align-middle mx-2 px-5.5 py-1.5 my-1"> Orange </button>
         <button  onClick={()=>setColor('purple')} style = {{backgroundColor : 'purple'}} className="bottom-12 rounded-2xl w-25 h-10 flex justify-between align-middle mx-2 px-5.5 py-1.5 my-1">purple </button>
        </div>
     </div>
  )
}
export default App;
