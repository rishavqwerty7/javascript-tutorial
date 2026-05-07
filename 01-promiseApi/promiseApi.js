
const p1=new Promise((resolve,reject )=> {
    setTimeout(()=>{
        resolve("P1 resolved")
    },3000)
})

const p2=new Promise((resolve,reject )=> {
    setTimeout(()=>{
        reject("P2 rejected")
    },2000)
})

const p3=new Promise((resolve,reject )=> {
    setTimeout(()=>{
        resolve("P3 resolved")
    },5000)
})

Promise.any([p1,p2,p3])
    .then(results => {
        console.log(results);

    })
    .catch(error => {
        console.error(error);
    });

