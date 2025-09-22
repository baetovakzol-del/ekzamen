let API ="https://dummyjson.com/products"
let jol = document.querySelector(".jol")


async function getService() {

    try {
        const res = await fetch(API)
        const data = await res.json()

        console.log(data);

       jol.innerHTML = data.products.map((item) => {
            return `<div class="card">
            <img src="${item.thumbnail
}" alt="" />
           
            <div class="card-btns">
                <button id"box" onclick="openModal('${item.id}')" class="update">ADD TO CART</button>
            </div>
 <div class="card-text">
                <h5>${item.brend}</h5>
                <h2>${item.category}</h2>
                 <p>${item.price}</p>
            </div>
       </div> `
        }).join("")

    } catch (error) {

    }

}
getService()