function Lenguage(args) {
    return (
        <div>
            <span>Lenguaje: {args.nombre} ID: {args.id} Likes: {args.likes}</span> <button onClick={args.onLike}>Like!</button>
        </div>
    )
}
export default Lenguage;