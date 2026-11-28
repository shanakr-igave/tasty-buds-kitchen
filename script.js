
// Food Gallery with Pagination


const galleryImages = [
    "images/gallery-1.jpeg",
    "images/gallery-2.jpeg",
    "images/gallery-3.jpeg",
    "images/gallery-4.jpeg",
    "images/gallery-5.jpeg",
    "images/gallery-6.jpeg",
    "images/gallery-7.jpeg",
    "images/gallery-8.jpeg",
    "images/gallery-9.jpeg",
    "images/gallery-10.jpeg"

];


const imagesPerPage = 8;
let currentPage = 1;

const galleryGrid = document.getElementById("galleryGrid");
const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");
const pageNumber = document.getElementById("pageNumber");

function displayGallery() {
    const start = (currentPage - 1) * imagesPerPage;
    const end = start + imagesPerPage;

    galleryGrid.innerHTML = "";

    galleryImages.slice(start, end).forEach((image, index) => {
        const img = document.createElement("img");
        img.src = image;
        img.alt = `Tasty Buds Kitchen food photo ${start + index + 1}`;
        galleryGrid.appendChild(img);
    });

    const totalPages = Math.ceil(galleryImages.length / imagesPerPage);

    pageNumber.textContent = `Page ${currentPage} of ${totalPages}`;
    prevPage.disabled = currentPage === 1;
    nextPage.disabled = currentPage === totalPages;
}

prevPage.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        displayGallery();
    }
});

nextPage.addEventListener("click", () => {
    const totalPages = Math.ceil(galleryImages.length / imagesPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        displayGallery();
    }
});

displayGallery();
