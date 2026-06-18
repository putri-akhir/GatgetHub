let cart = [];

function shopNow(){
    document.getElementById("produk")
    .scrollIntoView({behavior:"smooth"});

    alert("Selamat datang di produk GadgetHub!");
}

function addCart(namaProduk){

    cart.push(namaProduk);

    document.getElementById("jumlahCart").innerText =
    cart.length;

    document.getElementById("totalItem").innerText =
    cart.length;

    let cartList =
    document.getElementById("cartList");

    cartList.innerHTML = "";

    cart.forEach(function(item){
        let li = document.createElement("li");
        li.innerText = item;
        cartList.appendChild(li);
    });

    alert(namaProduk +
    " berhasil ditambahkan ke keranjang!");
}

function lihatKeranjang(){

    if(cart.length === 0){
        alert("Keranjang masih kosong.");
    }else{
        alert(
            "Jumlah produk dalam keranjang: "
            + cart.length
        );
    }
}

function checkout(){

    if(cart.length === 0){
        alert("Keranjang masih kosong!");
        return;
    }

    alert(
        "Checkout berhasil!\n" +
        "Total Produk: " + cart.length
    );

    cart = [];

    document.getElementById("cartList").innerHTML =
    "<li>Belum ada produk.</li>";

    document.getElementById("jumlahCart").innerText = 0;
    document.getElementById("totalItem").innerText = 0;
}

function hubungiKami(){
    alert("Hubungi kami di WhatsApp: 081234567890");
}

function faq(){
    alert(
        "FAQ\n\n" +
        "1. Apakah produk original? Ya.\n" +
        "2. Bisa COD? Ya.\n" +
        "3. Garansi tersedia? Ya."
    );
}

function chatbot(){
    let pesan =
    prompt("Halo! Ada yang bisa kami bantu?");

    if(pesan){
        alert(
            "Pesan Anda: " +
            pesan +
            "\nTerima kasih telah menghubungi GadgetHub."
        );
    }
}