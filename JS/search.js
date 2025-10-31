

// Books List
function createBooksList(items) {
    let event_grid = "";

    for (let i=0; i < items.length; i++) {
        div_class = 'book'
        if (items.length == 1) {
            div_class = 'book active'
        }

        let pic = `

        <div class="${div_class}" id="${i}" onclick="choose(${i})">
            <img src="${items[i].image_url}" alt="Cover of ${items[i].title}">
            <div class="txt">
                <h1>${items[i].title}</h1>
                <h2>By ${items[i].author}</h2>
                <p>Published: ${items[i].pubDate}</p>
                <p>Genre: ${items[i].genre}</p>
                <p>${items[i].description}</p>
            </div>
        </div>
        `;

        event_grid += pic;    
    }

    return event_grid;
}

function choose(id) {
    div = document.getElementById(id);

    if (div.classList.contains("active")){
        div.classList.remove("active");
        return
    }

    div.classList.add("active");
}

// Create the book list
document.getElementById("search-results").innerHTML = createBooksList(books);


function displayFilteredItems() {
    //Get keyword entered by user
    let keyword = document.getElementById("nav_search_input").value.toLowerCase();

    //Get filtered items
    let filteredItems = books.filter(books => {
        return books.title.toLowerCase().includes(keyword);
    });

    //Display the filtered items
    document.getElementById("search-results").innerHTML = createBooksList(filteredItems);
}



// Handle search from other page
function handleRedirectedSearch() {
    const params = new URLSearchParams(window.location.search);
    const query = params.get('q');

    input_field = document.getElementById("nav_search_input");
    input_field.value = query;

    displayFilteredItems();
}

handleRedirectedSearch();


function NarrowTo(genre) {
    //Get keyword entered by user
    let keyword = document.getElementById("nav_search_input").value.toLowerCase();

    //Get filtered items
    let filteredItems = books.filter(books => {
        return books.title.toLowerCase().includes(keyword);
    });

    if (genre == "All") {
        //Display all items, no filtering
        document.getElementById("search-results").innerHTML = createBooksList(filteredItems);
    } else {
        let filteredList = filteredItems.filter( item => {return item.genre == genre} );
        document.getElementById("search-results").innerHTML = createBooksList(filteredList);
    }

}


// Fill Filter Genre Buttons
function createGenreList() {
    let content = "<p style='font-weight: bold;'>Only Include</p>";

    for (let i=0; i < genres.length; i++) {
        
        let text = `

        <div class="option" onclick="NarrowTo('${genres[i]}')">${genres[i]}</div>
        `;

        content += text;    
    }

    return content;
}

document.getElementById("narrow").innerHTML = createGenreList();


// Handle genre filter from catalogue page
function handleRedirectedSearchbyGenre() {
    const params = new URLSearchParams(window.location.search);
    const genre = params.get('g');

    NarrowTo(genre)
}

handleRedirectedSearchbyGenre();