//to turn page into client component
//It means the page is rendered on the server
//but the event handlers are hydrated on the browser i.e the client.

//We don't make the whole page client.
//Instead we make an individual component client
//Page is by default server that does SSR.

"use client";

export default function Button(){
    return(
        <div className="bg-gray-300 text-black w-fit rounded p-1">
            <button onClick={()=>{
                alert("Button Clicked")
             }}>Click me !</button>
        </div>
    );
}