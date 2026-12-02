function ispisiTablicuMnozenja() {
    document.write('<table><thead><tr><th scope="col">X</th>');
    for (let kolona = 1; kolona <= 10; kolona++) {
        document.write('<th scope="col">' + kolona + '</th>');
    }
    document.write('</tr></thead><tbody>');

    for (let red = 1; red <= 10; red++) {
        document.write('<tr><th scope="row">' + red + '</th>');
        for (let kolona = 1; kolona <= 10; kolona++) {
            document.write('<td>' + red * kolona + '</td>');
        }
        document.write('</tr>');
    }

    document.write('</tbody></table>');
}

ispisiTablicuMnozenja();
