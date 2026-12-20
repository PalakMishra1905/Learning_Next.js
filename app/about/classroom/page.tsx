//to access this page /about/classroom
//because classroom folder is nested inside "about" folder.

import FilterUsers from "@/components/FilterUsers"

export default async function classroom(){

    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    return(
        <div>
            <h1>Classroom</h1>
            <p>This is the classroom page</p>
            <FilterUsers users={users}/>
        </div>
    );
}