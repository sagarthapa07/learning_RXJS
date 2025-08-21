//Observer k andar 3 dunction hote hai next ,error , and complete 

// function observable(obesrver){
//     // Producer
//     let counter = 1;
//     const Producer = setInterval(()=>{
//         obesrver.next(counter++);
//     },1000);
//     // un-subscription Logic//tearDown /Close
//     return () => {
//         clearInterval(Producer);
//     }
// }

// const closeFn1 = observable({
//     next: (data) => console.log('obs1',data),
//     error: (err) => console.log("obs1 error",err),
//     complete: () => console.log('obs1 Done'),
// })
// setTimeout(()=>{
//     closeFn();
// },5000 );

// setTimeout(()=>{
//     closeFn();
// },2000 );



// const closeFn2 = observable({
//     next: (data) => console.log('obs2',data),
//     error: (err) => console.log("obs2 error",err),
//     complete: () => console.log('obs2 Done'),
// })







// function observable(obesrver){
//     // Producer
//    obesrver.next("hello")
//    obesrver.next("world ")
//    obesrver.complete();
//    obesrver.next("i amm Still here ")
// }

// const closeFn1 = observable({
//     next: (data) => console.log('obs1',data),
//     error: (err) => console.log("obs1 error",err),
//     complete: () => console.    log('obs1 Done'),
// })
// setTimeout(()=>{
//     closeFn();
// },5000 );







class observable{
    constructor(bluePrint){
        this.observable=bluePrint;
    }

    subscribe(observer){
        this.observable(observer);
        return closeFn;
    }
}
function observable(obesrver){
// Producer
   obesrver.next("hello")
   obesrver.next("world ")
   obesrver.complete();
   obesrver.next("i amm Still here ")

   // un-subscription Logic//tearDown /Close
    return () => {
        clearInterval(Producer);
    }
}

const closeFn = observable({
    next: (data) => console.log('obs1',data),
    error: (err) => console.log("obs1 error",err),
    complete: () => console.log('obs1 Done'),
})
setTimeout(()=>{
    closeFn();
},5000 );