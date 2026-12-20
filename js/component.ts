class CardComponent extends HTMLElement {
  constructor() {
    super()

    let BaseObj = this.attachShadow({ mode: "open" })
    let temp = document.createElement("div")
    temp.classList.add("section-card-item")
    temp.innerHTML = `
    <style>
      :host{
        height:250px;
        width: 250px;
        display:block;
      }

     .section-card-item {
      transition: ease-in-out 0.6s;
      display: flex;
      flex-direction: column;
      justify-content: end;
      height: 100%;
      width: 100%;
      color: #323232;
      backdrop-filter: blur(10px);
      background-image: linear-gradient(to top, #fffdfd8f 50%, #00000000);
      transform:translateY(300px)
      }

      .title {
        font-size: 20px;
        font-weight: bold;
        margin-left: 15px;
        margin-top: 0;
        margin-bottom: 10px;
      }

      .info {
        margin-top: 0;
        margin-left: 15px;
        margin-right: 10px;
        font-size: 15px;
      }

    </style>
          <p class="title">${this.getAttribute("title") || "title is null"}</p>
          <p class="info">${this.getAttribute("info") || "info is null"}</p>
        `

    BaseObj.appendChild(temp)

    const card = this; // section-card 宿主
    const item = this.shadowRoot?.querySelector<HTMLDivElement>(".section-card-item") as HTMLDivElement;

    card.addEventListener("mouseenter", () => {
      item.style.transform = "translateY(0)"
      item.style.backdropFilter = "blur(10px)"
    })

    item.addEventListener("mouseout", () => {
      item.style.transform = "translateY(300px)";
      card.style.backdropFilter = "blur(0px)";
    })

    document.querySelector("article")?.addEventListener("mouseover", () => {
      item.style.transform = "translateY(300px)";
      card.style.backdropFilter = "blur(0px)";
    })
  }
}

customElements.define("section-card", CardComponent)