// let a = 10
// function outer(){
//     let b = 20
//     function inner(){
//         let c = 30
//         console.log(a, b, c)
//     }
//     inner()
// }
// outer() 

// Closure

function outer(){
    let count = 0, tmp = 0
    function inner(){
        // count = 100
        count++, tmp += 10
        console.log(count)
        console.log(tmp)
        // while(count>1){count--}
        // console.log(count)
    }
    return inner
}
let val = outer()
outer()
console.log(val)
val();
val();
val();