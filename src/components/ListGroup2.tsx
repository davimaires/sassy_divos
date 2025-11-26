function ListGroup2() {
    const items: string[] = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];
    //items = [];

    // no caso da lista vazia, o componente retorna esse
    // conteúdo completamente diferente
    // não basta trocar a ul pelo p, pois o título "UMA LISTA"
    // sumiria, temos que trocar o componente inteiro,
    // inclusive o "fragment" que o contém
    if (items.length === 0)
        return (
            <>
                <h1>
                    UMA LISTA
                    <p>Nenhum item</p>
                </h1>
            </>
        );

    // map() itera por todos os elementos do array items
    // e converte o tipo de cada um para o tipo depois de '=>'

    // cada elemento adicionado dinamicamente deve ter uma 'key' única
    // pra poder ser identificada e manipulada depois
    // normalmente, se o dado for lido de uma API, ele vem com a propriedade '.id',
    // que pode ser usada como chave única
    return (
        <>
            <h1>UMA LISTA</h1>
            <ul className="list-group">
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </>
    );
}

export default ListGroup2;
