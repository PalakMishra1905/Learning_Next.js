//to access this page /about/classroom
//because classroom folder is nested inside "about" folder.

import { Suspense } from "react";
import FilterUsers from "@/components/FilterUsers";

async function UsersList() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  return <FilterUsers users={users} />;
}

export default function Classroom() {
  return (
    <div>
      <h1>Classroom</h1>
      <p>This is the classroom page</p>
      <Suspense fallback={<p>Loading users...</p>}>
        <UsersList />
      </Suspense>
    </div>
  );
}