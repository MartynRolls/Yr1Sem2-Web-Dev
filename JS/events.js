

////////////////// Place all the Events on the Event/Programme Page //////////////////

// Create the event grid function
function createEventGrid() {
    let event_grid = "";

    let grid_sides = ["picture-container-left", "picture-container-right"];

    for (let i=0; i < events.length; i++) {
        let pic = `

        <div class="${grid_sides[i%2]}">
            <img src="${events[i].image_url}" alt="Image for ${events[i].title}">
            <div id="text">
                <h1>${events[i].title}</h1>
                <p>${events[i].description}</p>
            </div>
        </div>
        `;

        event_grid += pic;    
    }

    return event_grid;
}

// Create the event grid
document.getElementById("event-grid").innerHTML = createEventGrid();