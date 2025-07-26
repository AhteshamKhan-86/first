const container = document.querySelector(".container");

// const newimage = document.createElement("img")
// newimage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png`
// container.append(newimage)

// const para = document.createElement("p")
// para.innerText = "1"
// container.append(para)

for(i = 1; i <= 500; i++){
    const newimage = document.createElement("img")
    const para = document.createElement("p")
    newimage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`
    para.innerText = i
    container.append(newimage,para)
}

const myimage = document.querySelector(".container > img:nth-child(9)")