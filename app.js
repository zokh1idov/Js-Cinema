const boxs = document.querySelector(".boxs")
const titles = document.querySelector(".title")
const title = document.querySelector(".text")
const header = document.querySelector("header")

const imgs = [
    {
        title: "The Avengers Infinity War",
        description: "The Avengers are a team of superheroes and the protagonists of the Marvel Cinematic Universe (MCU) media franchise, based on the eponymous team from Marvel Comics created by Stan Lee and Jack Kirby in 1963. Founded by S.H.I.E.L.D. director Nick Fury, the team is a United States–based organization composed primarily of superpowered and gifted individuals.",
        img: "imgs/bg1.jpg",

    },
    {
        title: "X - Men Apocalypse",
        description: "X-Men is an American superhero film series based on the X-Men, a group of characters created by Stan Lee and Jack Kirby for comic books published by Marvel Comics. Encompassing thirteen live-action films, it was produced by 20th Century Fox[a] and Marvel Entertainment from 2000 to 2020.",
        img: "imgs/с-2.jpg",
    },
    {
        title: "Spider man No Way Home",
        description: " Sociis egestas eu ultrices tristique. Mi in viverra aliquam varius   eu felis. Ultrices diam turpis mi tincidunt. Ut morbi sed lorem tempor.",
        img: "imgs/с-10.jpg",

    },
    {
        title: "Aquamen Home is calling",
        description: "Aquaman is a 2018 American superhero film based on the DC character of the same name. Co-produced and distributed by Warner Bros. Pictures, it is the sixth film in the DC Extended Universe (DCEU)",
        img: "imgs/с-3.jpg",

    },
]


boxs.innerHTML = ""
imgs.map((item, index) => {
    boxs.innerHTML += `
             <div onclick="func1(${index})" class="card">
                <img src="${item.img}" alt="" />
              </div>
`
})


const func1 = (index) => {
    console.log("salom");
    titles.textContent = imgs[index].title
    title.textContent = imgs[index].description
    header.style.backgroundImage = `url(${imgs[index].img})`
    
    }


