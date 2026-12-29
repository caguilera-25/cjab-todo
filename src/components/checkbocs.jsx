function Checkbocs(arg) {
    return (
        <>
        <input
            type="checkbox"
            checked={!!arg.hecha}
            onChange={() => arg.onToggle(arg.id)}
            />
            </>
    )
}
export default Checkbocs;