let start = document.getElementById("start")
let pouza = document.getElementById("pouza")
let restart = document.getElementById("restart")
let son = document.getElementById('son')

start.addEventListener('click',()=>{
    let son1 = 0
   

    let toxta = setInterval(()=>{
        son1++
       
        son.textContent=son1
    }, 1000)
    pouza.addEventListener('click',()=>{
        setTimeout(()=>{
            clearInterval(toxta)
        });

        restart.addEventListener('click',()=>{
          let nol = 0
         
          son.textContent = nol
        })

    })
    
})