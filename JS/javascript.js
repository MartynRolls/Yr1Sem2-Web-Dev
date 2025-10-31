let events = [
    {id: 1, image_url: 'Images/Events/image1.png', title: 'Witch Craft', description: 'Learn to create your own jewelled tree to take home. All materials provided; no experience necessary. We may take photos or video recording during events and programmes which may be used in Council promotional material.'},
    {id: 2, image_url: 'Images/Events/image2.png', title: 'Tiny Art Show', description: 'You can create one masterpiece using any materials you like – collage, harakeke, flowers, paint, pencils, clay, embroidery, scrapbook paper etc. and combine them in any way you like, as long as you incorporate the canvas and your work is tiny.'},
    {id: 3, image_url: 'Images/Events/image3.jpg', title: 'Can You Handle the Steam?', description: 'This Spring School Holidays 20 September - 5 October, we\'ve got heaps happening across our three libraries to keep the kids entertained. Check out the listings below and don\'t forget to keep checking in with us on Facebook and Instagram, too!'},
    {id: 4, image_url: 'Images/Events/image4.png', title: 'Chinese Language Festival', description: 'Join us on Wednesday 8 October for a celebration of Chinese culture. Hastings Library .30 - 5.30pm - There will be fun activities for all the family to enjoy! 5.45 - 7.45pm No-Bake Mooncake Making. Register for your place at the table by clicking on the registration button below.'},
    {id: 5, image_url: 'Images/Events/image5.png', title: 'LOTE', description: 'Each of our eBook collections have Apps to make borrowing to your device quick and easy. LOTE is a database of digital books in World Languages created for children, so they can enjoy books and learn language through storytelling. The platform provides over 1600+ digital books in 50+ languages, together with English translations. New books and languages are released each month.'},
];

////////////////// Search Bar //////////////////
function redirectToSearch() {
    const query = document.getElementById('nav_search_input').value.toLowerCase();
    if (query) {
        window.location.href = `catalogue_search.html?q=${encodeURIComponent(query)}`;
    }
}

////////////////// Accessability Options //////////////////
function speakText() {
    let getText = document.body.textContent;
    let excludedText = document.getElementById("google_translate_element").textContent;
    
    getText = getText.replace(excludedText, "");  // Exculde google's list of languages

    //Use API: Text To Speech to convert this getText to voice
    let utterance = new SpeechSynthesisUtterance(getText);
    //Adjust the speaker properties
    utterance.lang = 'en-NZ';
    utterance.pitch = 1;
    utterance.rate = 1;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);

    // Replace speaker icon and command with stop functions
    let content = `<img src="Images/Accessibility Icons/Stop.png" alt="Talk Aloud" onclick="stopSpeaking()">`;

    document.getElementById("speaker").innerHTML = content;
}

function stopSpeaking () {
    speechSynthesis.cancel();

    // Replace stop icon and command with start functions
    let content = `<img src="Images/Accessibility Icons/Speaker.png" alt="Talk Aloud" onclick="speakText()">`;

    document.getElementById("speaker").innerHTML = content;
}

function googleTranslateElementInit() {
    new google.translate.TranslateElement({pageLanguage: 'en'}, 'google_translate_element');
}

function openTranslate() {
    let content = `<img src="Images/Accessibility Icons/Translate.png" alt="Translate" onclick="closeTranslate()">`;

    document.getElementById("translate").innerHTML = content;
    
    document.getElementById("google_translate_element").classList.remove('closed');
}

function closeTranslate() {
    let content = `<img src="Images/Accessibility Icons/Translate.png" alt="Translate" onclick="openTranslate()">`;

    document.getElementById("translate").innerHTML = content;
    
    document.getElementById("google_translate_element").classList.add('closed');
}

function closeOptions() {
    closeTranslate()
    document.getElementById("accessibility-window").classList.add('closed');
}


////////////////// Manage the Event Carousel on the Home Page //////////////////

// Create the event carousel function
function createEventCarousel() {
    let event_pictures = "";

    for (let i=0; i < events.length; i++) {
        let pic = `
        
        <div id="${i}">
            <img src="${events[i].image_url}">
        </div>

        `;

        event_pictures += pic;    
    }

    return event_pictures;
}

// Create the event carousel
document.getElementById("event-slideshow").innerHTML = createEventCarousel();

// Carousel index starts at 0
let index = 0;

// Change the index and switch which image is active
function switchImage() {
    if (index >= events.length) index = 0;

    let prevIndex = index - 1
    if (prevIndex < 0) prevIndex = events.length - 1;

    prevSlide = document.getElementById(prevIndex);
    prevSlide.classList.remove('active');

    nextSlide = document.getElementById(index);
    nextSlide.classList.add('active');
}

// Set the carousel timing
setInterval(() => {
    index++;
    switchImage();
}, 3000);

switchImage();
