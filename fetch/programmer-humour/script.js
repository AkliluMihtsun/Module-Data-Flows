const url = "https://xkcd.now.sh/?comic=latest";
async function fetched() {
  const response = await fetch(url);
  return response.json();
}

async function init() {
  const objectData = await fetched();
  console.log(objectData);
  const humourSection = document.createElement("section");
  humourSection.id = "humour-container";
  const image = document.createElement("img");
  image.id = "image";
  image.src = objectData.img;
  image.alt = "Latest humour";
  humourSection.appendChild(image);
  document.body.append(humourSection);
}
init();
