class person{
    constructor(name,age,salary){
        this.name = name
        this.age = age
        this.salary = salary
    }
    showDetails(){
        console.log(`Name is : ${this.name}`)
        console.log(`Age is : ${this.age}`)
        console.log(`Salary is : ${this.salary}`)
    }
}

const p1 = new person("Meheraj Hossain", 24, 20000)
const p2 = new person("Sajibul", 24, 20000)
p1.showDetails()
p2.showDetails()
