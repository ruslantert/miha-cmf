// Afișează un mesaj de bun venit la încărcarea paginii
window.addEventListener('DOMContentLoaded', () => {
    alert("Bine ai venit pe pagina dedicată Mihaelei!");
});

// Efect simplu la click pe imagini
const images = document.querySelectorAll('img');

images.forEach(img => {
    img.addEventListener('click', () => {
        img.style.transform = "scale(1.2)";
        setTimeout(() => {
            img.style.transform = "scale(1)";
        }, 500);
    });
});

// Schimbare culoare text la hover pe paragrafe
const paragraphs = document.querySelectorAll('p');

paragraphs.forEach(p => {
    p.addEventListener('mouseenter', () => {
        p.style.backgroundColor = "#ffe6f2";
    });
    p.addEventListener('mouseleave', () => {
        p.style.backgroundColor = "#ffffffaa";
    });
});


