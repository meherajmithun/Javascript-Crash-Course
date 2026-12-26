// function person(fName, lName){
//     this.firstName = fName
//     this.lastName = lName
// }

// let person1 = new person('John', 'Doe')
// let person2 = new person('Micheal', 'Clark')

// person.prototype.getFullName = function(){
//     return this.firstName + ' '+this.lastName
// }
// console.log(person1.getFullName())
// console.log(person2.getFullName())


function product(name, price){
    this.ProdcutName = name
    this.Prodcutprice = price
}
let product1 = new product("Chips", 100)
let product2 = new product("Potato", 20)
let product3 = new product("Onion", 50)

product.prototype.showDetails = function(){
    console.log(`Product Name is : ${this.ProdcutName}`)
    console.log(`Product Price is : ${this.Prodcutprice}`)
}
product1.showDetails()
product2.showDetails()
product3.showDetails()


