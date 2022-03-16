getPlanetsPage("https://swapi.dev/api/planets");


function getPlanetsPage(url){
    fetch(url)
        .then(result =>
            result.json()
            // console.log(result.json());
            // console.log(fetchresult);
        )
        .then(result2 => {
            addToTable(result2);
        });

}


function addToTable(data){
    const nf = Intl.NumberFormat();
    let tbody = document.querySelector("#tbody");
    tbody.innerHTML = "";
    let residentButtons = [];
    for (let i of data.results){
        let row = `
        <tr>
            <td>${i.name}</td>
        `
        console.log(`${i.diameter} ${nf.format(i.diameter)}`);
        if (nf.format(i.diameter) === NaN){
            row += "<td>Unkown</td>";
        }
        else {
            row += `<td>${nf.format(i.diameter)} km</td>`
        }
        row += `<td>${i.climate}</td>
                <td>${i.terrain}</td>`
        if (i.surface_water === 'unknown'){
            row += `<td>Unknown</td>`;
        }
        else {
            row += `<td>${i.surface_water}%</td>`;
        }
        if (nf.format(i.population) === NaN){
            row += "<td>Unkown</td>";
        }
        else {
            row += `<td>${nf.format(i.population)} people</td>`;
        }
        row += `<td><button id="residents_${i.name}">${i.residents.length} Resident(s)</button></td>
                <td><button id="vote">Vote</button></td>`;

        tbody.innerHTML += row;
        residentButtons.push(document.querySelector(`#residents_${i.name}`));

    }

}



