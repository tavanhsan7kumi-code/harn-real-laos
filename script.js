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

async function getWeather(){
    let temp = document.querySelector("#shop-temp");
    let recommend = document.querySelector("#recommend");

    try {
        let response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=34.63&longitude=135.60&current=temperature_2m,wind_speed_10m&timezone=Asia/Tokyo");
        if (!response.ok) {
            throw new Error("มีข้อผิดพลาดในการดึงข้อมูลสภาพอากาศ");
        }
        let data = await response.json();
        let temperature = data.current.temperature_2m;
        temp.textContent = temperature + "°C";

        let picks = menu.filter(function (dish) {
            return temperature <= 12 ? dish.spicy === true : dish.spicy === false;
        });
        let names = picks.map(function (dish) {
            return dish.name;
        });
        recommend.textContent = "สำหรับอากาศในวันนี้ขอแนะนำ: " + names.join(", ");
    } catch (error) {
        console.error("มีข้อผิดพลาดในการดึงข้อมูลสภาพอากาศ:", error);
        recommend.textContent = "ยินดีต้อนรับสู่ Harn REAL LAOS";
        temp.textContent = "-";
    }
}
getWeather();




