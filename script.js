var btn = document.getElementById('btn3');
var otherbtn = document.getElementsByClassName('btn0');
var products = [{ name: 'jacket1', price: 15.50 },
{ name: 'jacket2', price: 17.00 },
{ name: 'jacket3', price: 18.00 },
{ name: 'jacket4', price: 20.03 }];


btn.addEventListener('click', function disc() {
    var product3price = products[2].price
    var discountPercent = 10;
    var discountAmount = product3price * discountPercent / 100;
    var finalprice =  product3price - discountAmount ;

    Swal.fire({
        title: "🎉 Congratulations!",
        icon: "success",
        text: `the final price after discount is  $${finalprice}  `
    });


})

for(var i = 0; i<otherbtn.length; i++){
    
otherbtn[i].addEventListener('click', function nodisc() {

     Swal.fire({
        title: "No Discount!",
        icon: "info",
        text: "You will need to pay the full price for this product.",
          confirmButtonText: "OK"
    });


})
}


