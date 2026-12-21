type ProfilePageAgeProps = {
    params: Promise<{ name: string; age: string }>;
};

export default async function ProfilePage({ params }: ProfilePageAgeProps) {
    const users = [
        {
            id: 1,
            name: "Rohan",
            email: "rohan.gupta@gmail.com",
            age: 20,
            bio: "Software Engineer with passion of web development.",
        },
        {
            id: 2,
            name: "Rohan",
            email: "rohan.sharma@gmail.com",
            age: 22,
            bio: "Software Engineer with passion of web development.",
        },
        {
            id: 3,
            name: "Rohan",
            email: "rohan.dev@gmail.com",
            age: 25,
            bio: "Software Engineer with passion of web development.",
        },
    ];

    const { name: username, age } = await params;

    const user = users.find(
        (u) =>
            u.name.toLowerCase() === username.toLowerCase() &&
            u.age.toString() === age
    );

    if (!user) {
        return (
            <div>
                <h1>User not found</h1>
                <p>
                    No user named &quot;{username}&quot; with age &quot;{age}&quot; exists.
                </p>
            </div>
        );
    }

    return (
        <div>
            <h1>{user.name}&apos;s profile page</h1>
            <p>{user.email}</p>
            <p>{user.age}</p>
            <p>{user.bio}</p>
        </div>
    );
}