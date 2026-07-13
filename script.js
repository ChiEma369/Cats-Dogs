function upDate(previewPic) {
    console.log("Event triggered!");
    console.log("Image alt: " + previewPic.alt);
    console.log("Image src: " + previewPic.src);

    let imageDiv = document.getElementById('image');
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    let imageDiv = document.getElementById('image');
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover over an image below to display here.";
}

function addTabIndex() {
    console.log("Page loaded. Adding tabindex to images.");
   
    let images = document.querySelectorAll('.preview');
    
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute('tabindex', '0');
    }
}