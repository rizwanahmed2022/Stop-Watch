const hour = document.querySelector('#hour')
const minuts = document.querySelector('#minuts')
const seconds = document.querySelector('#seconds')
const ms = document.querySelector('#ms')
var redbtn = document.querySelector('#redbtn')

var i = 0
var s = 0
var m = 0
var h = 0
var intervalTime;
function startTime(){
    intervalTime =  setInterval(() => {
        i +=1
        if(i<10){
            ms.innerHTML ='0'+i 
        }
        else if(i===60){
            ms.innerHTML = `00`
            s += 1
            i = 0
            if(s < 10){
                seconds.innerHTML ='0'+s
                if(redbtn.style.visibility !== 'hidden')
                    redbtn.style.visibility = 'hidden'
                else
                    redbtn.style.visibility = 'visible'     
                    
            }else if (s === 60){
                m += 1
                i = 0
                s = 0
                if(m<10){
                    minuts.innerHTML ='0'+m
                }else if(m === 60){
                    h += 1
                    m = 0
                    s = 0
                    i = 0
                    hour.innerHTML = h
                }else{
                    minuts.innerHTML = m
                }
            }else{
                seconds.innerHTML = s
                if(redbtn.style.visibility !== 'hidden')
                    redbtn.style.visibility = 'hidden'
                else
                    redbtn.style.visibility = 'visible'     
                
            }
        }
        else{
            ms.innerHTML =i        
        }

    }, 10);

}

function stopTime(){
    clearInterval(intervalTime)
    redbtn.style.visibility = 'visible'     

}


function resetTime(){
    clearInterval(intervalTime)
    ms.innerHTML = `00`
    minuts.innerHTML = `00`
    seconds.innerHTML = `00`
    hour.innerHTML = `00`
    i = 0
    m = 0
    s = 0
    h = 0
    redbtn.style.visibility = 'visible'     


}
