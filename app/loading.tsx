//The name of this file must be "loading.tsx" only.
//This is a reserve keyword file.
//loading page at app level will work for all pages.

export default function loading(){
    return(
       <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-32 w-32
            border-t-2 border-b-2 border-white"></div>
       </div>
    );
}