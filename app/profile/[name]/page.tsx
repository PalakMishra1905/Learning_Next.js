type ProfilePageProps = {
    params : Promise<{name : string}> //because folder name is '[name]'.
}

export default async function ProfilePage({params} : ProfilePageProps){

    const users = [
        {
            id : 1,
            name : 'Rohan',
            email : 'rohan.gupta@gmail.com',
            bio : 'Software Engineer with passion of web development.'
        },
        {
            id : 2,
            name : 'Neha',
            email : 'neha.arora@gmail.com',
            bio : 'AIML Engineer at Apple.'
        },
        {
            id : 3,
            name : 'Rahul',
            email : 'rahul.sharma@gmail.com',
            bio : 'Consultant at KPMG.'
        }
    ]

    const PageParams = await params

    const username = await PageParams.name

    const user = users.find(user => user.name.toLocaleLowerCase() === username.toLocaleLowerCase())

    if(!user){
        return(
            <div>
               <h1>User not found</h1>    
               <p>The user with "{username}" does not exist.</p>      
            </div>
        );
    }

    return(
        <div>
            <h1>{user?.name}'s profile page</h1>
            <p>{user?.email}</p>
            <p>{user?.bio}</p>
        </div>
    );
}