// function normalFunction(){
//     console.log('Hello ')
//     console.log('World')
// }
// normalFunction()
// normalFunction()

function* generatFunction(){
    // console.log('Stop Here!')
    yield 10;
    yield 20;
    yield 30;
    yield 40;
}

let res = generatFunction()
console.log(res.next())
console.log(res.next())
console.log(res.next())
console.log(res.next())
console.log(res.next())

for(let x of res){
    console.log(res.next())
}

function* generateID(){
    let id = 20245103430
    while(1){
        yield id++;
    }
}
let studentId = generateID()

let student = 100
while(student--){
    console.log(`Student is : ${studentId.next().value}`)
}

function* productList(){
    yield {name:"Onion", price: 100}
    yield {name: "Potato", price: 40}
    yield {name: "Ginger", price: 200}
    yield {name: "Chips", price: 20}
    yield {name: "carrot", price: 180}
}
function product(name, price){
    this.productName = name
    this.productPrice = price
}
product.prototype.Show = function(){
    console.log(`Product Name : ${this.productName}`)
    console.log(`Product Price : ${this.productPrice}`)
}
let item = productList()
for(let i=0; i<5; i++){
    let data = item.next().value
    let p1 = new product(data.name, data.price);
    p1.Show()
}