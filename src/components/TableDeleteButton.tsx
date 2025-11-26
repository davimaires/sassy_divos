function TableDeleteButton() {
    const handleDelete = () => console.log("Excluir");

    return (
        <>
            <button onClick={handleDelete}>Excluir</button>
        </>
    );
}

export default TableDeleteButton;
