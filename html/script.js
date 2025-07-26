const h1 = document.querySelector("h1")
const container = document.querySelector(".container");
// const newimage = document.querySelector('img');

const p = document.createElement("p")

// for( i = 2; i <= 100; i++){
//     const newcard = card.cloneNode()
//     newcard.innerText = i
//     container.appendChild(newcard)
// }

for (i = 1; i <= 1000; i++){
    const firstImage = document.createElement("img")
    firstImage.src =`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`
    container.appendChild(firstImage)
}

// const newimage = document.createElement("img")

// newimage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png`

// container.append(newimage)
