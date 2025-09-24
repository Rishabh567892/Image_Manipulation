const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d")

const h = window.innerHeight;
const w = window.innerWidth;

function setCanvas() {
  const dpr = window.devicePixelRatio;

  canvas.height = dpr * h;
  canvas.width = dpr * w;
}
setCanvas()

function rerenderCavas() {}

function renderImagePixel(fromX, fromY, toX, toY) {

  let initRandom = 3;
  const random = () => initRandom - Math.floor(Math.random() * initRandom * 2)

  let colorData = ctx.getImageData(Math.floor(fromX) + random(), fromY + random(), 1, 1).data;

  const color = `rgba(
  ${colorData[0]},
  ${colorData[1]},
  ${colorData[2]},
  ${colorData[3]}
  )`.replaceAll(" ", "").replaceAll("\n", "")

  ctx.fillStyle = color;
  ctx.fillRect(toX, toY, 1, 1)
}

const mainImg = new Image();
mainImg.src = "./primary.jpg";

mainImg.addEventListener("load", () => {
  const srcHeight = mainImg.height;
  const srcWidth = mainImg.width;

  let imgHeight, imgWidth;

  const imgRatio = srcWidth / srcHeight;

  const hRespectDevice = srcHeight / h;
  const wRespectDevice = srcWidth / w;

  if (hRespectDevice >= wRespectDevice) {
    imgHeight = h;
    imgWidth = h * imgRatio;
  } else {
    imgHeight = w / imgRatio;
    imgWidth = w;
  }

  const imgPosX = imgHeight === h ? (w - imgWidth) / 2 : 0;
  const imgPosY = imgHeight !== h ? (h - imgHeight) / 2 : 0;

  ctx.drawImage(
    mainImg,
    imgPosX,
    imgPosY,
    imgWidth,
    imgHeight
  );

  for (let x = 1; x <= 50; x++) {
    for (let y = 1; y <= 50; y++) {
      renderImagePixel(imgPosX + x, imgPosY + y, 20 + x, 20 + y)
    }
  }

})
