// All the routing folders must be created inside "app" folder.
//A file created inside a folder must always be named page.tsx
// Example : inside "about" folder we created "page.tsx". On the url type 
///about to access this page
import Button from "@/components/Button"
 

export default function About(){
    return(
        <div>
            <h1>About Page</h1>
            <p>This is about page of the application.</p>
            <Button/>
        </div>
    )
}