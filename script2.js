class CanvasAnimation {

  constructor({ canvas }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.h = window.innerHeight;
    this.w = window.innerWidth;
    this.img = new Image();
    this.src = "./primary.jpg";
    this.imgHeight;
    this.imgWidth;
    this.imgX;
    this.imgY;
    this.renderObjects = [];

    this.img.src = this.src;

    this.setCanvas()

    this.img.addEventListener("load", () => {
      this.loadImage();
      this.render();
    });

    window.addEventListener("mousemove", e => {
      this.mouseMove({ x: e.x, y: e.y })
    })

    this.hideObject();

    this.range = prompt('Enter number: ');
  }

  setCanvas() {
    const dpr = window.devicePixelRatio;

    this.canvas.height = dpr * this.h;
    this.canvas.width = dpr * this.w;
  }

  render() {
    console.log(this.renderObjects)

    this.ctx.clearRect(0, 0, this.w, this.h)

    this.ctx.drawImage(
      this.img,
      this.imgX,
      this.imgY,
      this.imgWidth,
      this.imgHeight
    );


    this.renderObjects.forEach(({ type, data }) => {

      const { x, y, w, h } = data;

      if (type === "image") {
        this.ctx.drawImage(data, x, y, w, h);

      } else if (type === "rect") {

        this.ctx.fillStyle = data.color;
        this.ctx.fillRect(x, y, w, h);
      }
    });
  }

  // renderImagePixel(fromX, fromY, toX, toY) {
  renderImagePixel(x, y) {

    let initRandom = 3;
    const random = () => initRandom - Math.floor(Math.random() * initRandom * 2)

    let colorData = this.ctx.getImageData(
      // Math.floor(fromX) + random(),
      // Math.floor(fromY) + random(),
      Math.floor(x) + random(),
      Math.floor(y) + random(),
      1,
      1
    ).data;

    const [r, g, b, a] = colorData;

    const color = `rgba(${r},${g},${b},${a})`
      .replaceAll(" ", "").replaceAll("\n", "")

    this.renderObjects.push({
      type: "rect",
      data: { x: x, y: y, h: 1, w: 1, color }
    })
  }

  loadImage() {
    let naturalHeight = this.img.height;
    let naturalWidth = this.img.width;

    const imgRatio = naturalWidth / naturalHeight;

    const hResDevice = naturalHeight / this.h;
    const wResDevice = naturalWidth / this.w;

    if (hResDevice >= wResDevice) {
      this.imgHeight = this.h;
      this.imgWidth = this.h * imgRatio;
    } else {
      this.imgHeight = this.w / imgRatio;
      this.imgWidth = this.w;
    }

    this.imgX = this.imgHeight === this.h ? (this.w - this.imgWidth) / 2 : 0;
    this.imgY = this.imgHeight !== this.h ? (this.h - this.imgHeight) / 2 : 0;

  }

  mouseMove({ x, y }) {
    let range = this.range;

    for (let i = -5; i <= range; i++) {
      for (let j = -5; j <= range; j++) {
        this.renderImagePixel(x + i, y + j);
      }
    }

    this.render()
  }

  hideObject() {

    setTimeout(() => {
      this.renderObjects = this.renderObjects.filter((_, i) => i > 100);

      this.hideObject()

      this.renderObjects.length && this.render()
    }, 0.1);

  }

}

new CanvasAnimation({
  canvas: document.querySelector("canvas")
});
