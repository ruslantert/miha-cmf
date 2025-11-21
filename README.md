
[index.html](https://github.com/user-attachments/files/23685146/index.html)
<!DOCTYPE html>
<html lang="ro">
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mihaela</title>
    <link rel="shortcut icon" href="maica.jpg" type="image/x-icon">
<link rel="stylesheet" href="index.css">
</head>


<body>
    <script> scr="idex.js" </script>
    <H1> Mihaela cea mai frumoasa fata din lume</H1>
    <p>Mihaela este o fata foarte frumoasa si desteapta. Ea are parul lung si ochii albastri ca cerul. Zambetul ei poate lumina orice camera si inima oricui.</p>
    <p>Pe langa frumusetea ei exterioara, Mihaela este si o persoana cu suflet mare. Ea este mereu dispusa sa ajute pe cei din jur si sa ofere sprijin atunci cand cineva are nevoie sau trimite nahui.</p>
    <p>Mihaela are multe talente, printre care se numara si pasiunea pentru muzica, dans si bautul.</p>
    <p>In concluzie, Mihaela nu este doar o fata frumoasa, ci si o persoana minunata, care aduce bucurie si lumina in viata celor din jurul ei mai ales a mea.</p> 
    <img src="norm.jpg" alt="Mihaela" width="300" height="400">
    <p>Recent, ea sa dus la Franta, un loc minunat si plin de oportunitati.</p>
    <p> Un loc unde i se potriveste perfect si unde poate sa-si urmeze visele cu incredere si entuziasm.
    </p>
    <img src="preferata.jpg" alt=" Mihaela in Franta" width="300" height="400">
<p>Mihaela are o prezență care atrage atenția chiar și în cele mai simple momente. Ținuta ei, formată dintr-un top lejer și blugi, îi pune în valoare naturalețea și silueta armonioasă. Nu are nevoie de accesorii sau artificii ca să iasă în evidență — felul în care se poartă spune totul.</p>
<img src="ssii.jpg" alt=" Mihaela casual" width="300" height="400">






</body>
</html>
  [index.css](https://github.com/user-attachments/files/23685158/index.css)
/* Reset simplu */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, Helvetica, sans-serif;
}

/* Fundal general */
body {
    background: linear-gradient(135deg, #ffe6f2, #ffd9ec);
    padding: 20px;
    color: #333;
    line-height: 1.6;
}

/* Titlul principal */
h1 {
    text-align: center;
    font-size: 32px;
    color: #d6006d;
    margin-bottom: 20px;
    text-shadow: 1px 1px 3px #ffffff;
}

/* Paragrafe */
p {
    max-width: 700px;
    margin: 10px auto;
    font-size: 18px;
    background: #ffffffaa;
    padding: 12px 18px;
    border-radius: 10px;
    backdrop-filter: blur(3px);
    box-shadow: 0 4px 10px #00000020;
}

/* Imagini */
img {
    display: block;
    margin: 20px auto;
    border-radius: 15px;
    box-shadow: 0 4px 20px #00000040;
    transition: transform 0.3s ease;
}

/* Efect la hover pe imagine */
img:hover {
    transform: scale(1.05);
}

/* Responsive pentru telefoane */
@media(max-width: 600px) {

    h1 {
        font-size: 26px;
    }

    p {
        font-size: 16px;
        padding: 10px 14px;
    }

    img {
        width: 90%;
        height: auto;
    }
}
/* Responsive pentru telefoane */
@media (max-width: 600px) {

    body {
        padding: 10px;
    }

    h1 {
        font-size: 24px;
        text-align: center;
    }

    p {
        font-size: 16px;
        padding: 8px 12px;
        max-width: 100%;
    }

    img {
        width: 90%;      /* Imaginile se scalează la 90% din ecran */
        height: auto;
        margin: 15px auto;
    }
}


    [index.js](https://github.com/user-attachments/files/23685159/index.js)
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


