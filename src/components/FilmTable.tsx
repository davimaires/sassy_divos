import TableDeleteButton from "./TableDeleteButton";
import TableEditButton from "./TableEditButton";

function FilmTable() {
    return (
        <>
            <table>
                <tbody>
                    <tr>
                        <th>Imagem</th>
                        <th>Título</th>
                        <th>Ano</th>
                        <th>Ações</th>
                    </tr>
                    <tr>
                        <th>Imagem 1</th>
                        <th>O Senhor dos Aneis: A Sociedade do Anel</th>
                        <th>2001</th>
                        <th>
                            <TableEditButton />
                            <TableDeleteButton />
                        </th>
                    </tr>
                    <tr>
                        <th>Imagem 2</th>
                        <th>O Senhor dos Aneis: As Duas Torres</th>
                        <th>2002</th>
                        <th>
                            <TableEditButton />
                            <TableDeleteButton />
                        </th>
                    </tr>
                    <tr>
                        <th>Imagem 3</th>
                        <th>O Senhor dos Aneis: O Retorno do Rei</th>
                        <th>2003</th>
                        <th>
                            <TableEditButton />
                            <TableDeleteButton />
                        </th>
                    </tr>
                </tbody>
            </table>
        </>
    );
}

export default FilmTable;
