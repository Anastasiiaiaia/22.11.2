class Product {
    constructor(name, price, amount) {
        this.name = name;
        this.price = price;
        this.amount = amount;
    }
}
let product1 = new Product("apple", 3.75, 5);
let product2 = new Product("banana", 3.55, 8);
let product3 = new Product("orange", 3.20, 6);
function purchase(product) {
    if(product.amount === 0) {
        throw new RangeError("Product not in stock");
    }
    else if(product.price < 0) {
        throw new RangeError("Price can't be less than 0");
    }
    product.amount--;
    console.log(`${product.name} was purchased`);
}
try {
    purchase(product1);
    purchase(product2);
    purchase(product3);
}
catch(error) {
    console.log(error.name + ": " + error.message);
}