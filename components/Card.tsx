//Defines the datatype of props
type CardProps = {
   title : String,
   description : String
}

export default function Card({title, description} : CardProps){
    return(
        <div className="card p-4 rounded w-fit shadow-md bg-gray-900 mb-5">
            <h1 className="text-lg font-bold mb-2 text-white">{title}</h1>
            <p className="text-gray-300">{description}</p>
        </div>
    )
}