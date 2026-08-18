let users = [
  {
    name: "messi",
    pic: "https://i.pinimg.com/736x/26/61/fb/2661fb011f9f83021ddb8ad842b03f5e.jpg",
    bio: "world champ 🏆 | still dribbling past my problems ⚽✨ | mate over everything 🧉"
  },
  {
    name: "john wick",
    pic: "https://i.pinimg.com/736x/df/ff/25/dfff25a3fca04c783167be6be55d0f98.jpg",
    bio: "dog dad 🐶🖤 | retired but not really | don't touch my mustang 🚗💨"
  },
  {
    name: "cristiano ronaldo",
    pic: "https://i.pinimg.com/736x/70/ff/64/70ff647552ebbcdaeae0cc86356f8225.jpg",
    bio: "main character energy 🇵🇹 | siuuuuuu 🐐 | gym > therapy 🏋️‍♂️✨"
  },
  {
    name: "kratos",
    pic: "https://i.pinimg.com/736x/17/28/72/172872be0e6910c44be4ab2e9dc95fb4.jpg",
    bio: "boy. 🪓❄️ | retired | anger management in progress 😡🔱"
  },
  {
    name: "batman",
    pic: "https://i.pinimg.com/736x/8e/a9/c4/8ea9c4031fb36a75b7e53227d895429f.jpg",
    bio: "i am vengeance 🦇🖤 | nocturnal | billionaire by day, shadows by night 🌃"
  },
  {
    name: "hulk",
    pic: "https://i.pinimg.com/736x/9f/a1/cf/9fa1cfa940eb11ee538a07c893d8702c.jpg",
    bio: "always angry 🟢💥 | just here to smash | science geek on the low 🧬"
  },
  {
    name: "simon 'ghost' riley",
    pic: "https://i.pinimg.com/736x/a6/07/b5/a607b5407acf0a5fcd02ad668539bad2.jpg",
    bio: "never show your face 💀🪖 | 141 | quite literally a ghost 🌫️"
  },
  {
    name: "peter parker",
    pic: "https://www.chromethemer.com/download/hd-wallpapers/minimalist-spiderman-3840x2160.jpg",
    bio: "friendly neighborhood web-head 🕸️📸 | perpetually late | pizza > everything 🍕"
  },
  {
    name: "miles morales",
    pic: "https://cdn.wallpapersafari.com/63/86/hRVIHE.jpg",
    bio: "brooklyn's finest 🕷️⚡️ | beats & webs | leaping on a leap of faith 🎧🏙️"
  }
];



function showUsers(arr) {
  arr.forEach(function (user) {
    // Create outer card div
    const card = document.createElement("div");
    card.classList.add("card");

    // Create image
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    // Create blurred-layer div
    const blurredLayer = document.createElement("div");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    blurredLayer.classList.add("blurred-layer");

    // Create content div
    const content = document.createElement("div");
    content.classList.add("content");

    // Create h3 and paragraph
    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    // Append heading and paragraph to content
    content.appendChild(heading);
    content.appendChild(para);

    // Append all to card
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    // Finally, append card to the body or any container
    document.querySelector(".cards").appendChild(card);
  });
}

showUsers(users);


let inp=document.querySelector(".inp");
inp.addEventListener("input", ()=>{
    let newUsers=users.filter((user)=>{
        return user.name.startsWith(inp.value);
    });

    document.querySelector(".cards").innerHTML="";
    if(newUsers.length>=1)
      showUsers(newUsers);
    else{
      const content = document.createElement("div");
      content.classList.add("text-white", "text-xl", "mt-10");

      // Create h3 and paragraph
      const heading = document.createElement("h3");
      heading.textContent = "No Users Found";

      content.appendChild(heading);
      document.querySelector(".cards").appendChild(content);
    }
})

