declare const $: any;

class Card {
    constructor(id: number, title: string, info: string, image: string) {
        this.id = id
        this.title = title
        this.info = info
        this.image = image
    }

    id: number = 0;
    title: string = "";
    info: string = "";
    image: string = "";
}

function NavItemAnimate(id: number) {
    $(".nav-line").css("left", window.screen.width - 160 * id - 160 * 1 - 78.5);
    $(".nav-line").css("backgroundColor", "#137548")
}


(() => {
    let DataList = new Array<Card>();
    DataList.push(new Card(0, "JavaScript基础教程", "JavaScript是一种轻量级、解释型或者说即时编译型的编程语言", "&quot;./img/content/js-logo.png&quot;"))
    DataList.push(new Card(1, "CSS基础教程", "CSS是一种用于装饰网页的层叠样式语言。", "&quot;./img/content/CSS-logo.png&quot;"))
    DataList.push(new Card(2, "HTML5基础教程", "HTML一种搭建网页骨架的语言。", "&quot;./img/content/html5-logo.png&quot;"))

    $(".nav-item").hover((e: Object) => { NavItemAnimate(e.target.dataset.nav) })
    $("nav").mouseout(() => { $(".nav-line").css("backgroundColor", "transparent") })
})()