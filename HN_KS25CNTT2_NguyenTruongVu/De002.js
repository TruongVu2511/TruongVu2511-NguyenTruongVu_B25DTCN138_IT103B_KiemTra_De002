// let products = [
//     {name: "Laptop Dell XPS 13", price: 28500000, stock: 12 },
//     {name: "Chuột Logitech MX Master", price: 1850000, stock: 34},
//     {name: "Bàn phím Keychron K2", price: 2200000, stock: 7},
//     {name: "Áo thun Basic Uniqlo",price: 390000,stock: 0 },
//     {name: "Cà phê rang xay 500g ", price: 185000, stock: 58},
// ]
// localStorage.setItem("products",JSON.stringify(products));
let products = JSON.parse(localStorage.getItem("products"));
let editName = 0;
function renderPro (products){
    let proListElement = document.getElementById("tbody");
    proListElement.innerHTML = "";
    products.forEach(product => {
        proListElement.innerHTML += `<tr>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.stock}</td>

        </tr>`
        
    })

}
renderPro();

function addPro(e){
e.preventDefault();
   const nameInput = document.getElementById("iName");
   const priceInput = document.getElementById("iPrice");
   const stockInput = document.getElementById("iStock");
   const name = nameInput.value.trim();
   const price = priceInput.value;
   const stock = stockInput.value;
   if(!name){
    alert("Tên sản phẩm không được để trống");
    return;
   }
    if(products.some(p => p.name.toLowerCase() === name.toLowerCase())){
        alert("Tên sản phẩm đã tồn tại");
        return;
    }
    if(price <= 0){
        alert("Giá bán phải là số dương");
        return;
    }
    if(stock < 0 || !Number.isInteger(Number(stock))){
        alert("Tồn kho phải là số nguyên không âm");
        return;
    }
    const newProduct = {
        name: name,
        price: Number(price),
        stock: Number(stock),
    };
    products.push(newProduct);
}
localStorage.setItem("products", JSON.stringify(products));
renderPro(products);


function deletePro(name){
    if(confirm("Bạn có chắc chắn muốn xóa sản phẩm không ?")){
        products = products.filter(p => p.name !== name);
        localStorage.setItem("products", JSON.stringify(products));
        renderPro(products);
    }else{
        return false;
    }
}

