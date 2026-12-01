let menu = [
    { name: "ไก่ย่าง", price: 980, img: "GrillChick.jpg", spicy: false },
    { name: "ปลาย่าง", price: 1350, img: "FishG.jpg", spicy: false },
    { name: "หมูกรอบ", price: 1100, img: "MouK.jpg", spicy: false },
    { name: "ลาบ", price: 980, img: "Larb.jpg", spicy: true },
    { name: "ส้มตำ", price: 1100, img: "PAYAYA.jpg", spicy: true },
    { name: "ไก่สะเต๊ะ", price: 1200, img: "SteakC.jpg", spicy: false }
];

let grid = document.querySelector("#menu-grid");
let total = Number(localStorage.getItem("total")) || 0;
let count = Number(localStorage.getItem("count")) || 0;
let totalText = document.querySelector("#total");
let countText = document.querySelector("#count");
totalText.textContent = total;
countText.textContent = count;

function renderMenu(arr) {
    grid.innerHTML = "";

    for (let i = 0; i < arr.length; i++) {
        let card = document.createElement("div");
        card.className = "menu-card";

        let img = document.createElement("img");
        img.src = arr[i].img;
        img.alt = arr[i].name;

        let h3 = document.createElement("h3");
        h3.textContent = arr[i].name;

        let price = document.createElement("p");
        price.className = "price";
        price.textContent = `${arr[i].price}yen`;

        let btn = document.createElement("button");
        btn.textContent = "เพี่มลงตะกร้า";
        btn.addEventListener("click", function () {
            total += arr[i].price;
            count += 1;
            totalText.textContent = total;
            countText.textContent = count;
            localStorage.setItem("total", total);
            localStorage.setItem("count", count);
        });


        card.appendChild(img);
        card.appendChild(h3);
        card.appendChild(price);
        card.appendChild(btn);


        grid.appendChild(card);



    }

}
renderMenu(menu);

let clearBtn = document.querySelector("#clear-btn");

clearBtn.addEventListener("click", function () {
    localStorage.removeItem("total");
    localStorage.removeItem("count");
    total = 0;
    count = 0;
    totalText.textContent = 0;
    countText.textContent = 0;
});




