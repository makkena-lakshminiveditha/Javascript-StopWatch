let time = document.getElementById("time")
let hour=0
let sec=0
let min=0
let isTimeRunning=false;
let clock;
function startBtn(){
    if(isTimeRunning){
        return 
    }
    isTimeRunning = true
    clock = setInterval(function(){
        if(min==60){
            hour++;
            min=0
        }
        if(sec==60){
            min++;
            sec=0;
        }
        let minutes;
        let seconds;
        let hours;
        if(hour<10){
            hours="0"+hour
        }else{
            hours=hour
        }
        if(sec<10){
            seconds="0"+sec
        }else{
            seconds=sec
        }
        if(min<10){
            minutes="0"+min
        }else{
            minutes=min
        }
        time.textContent = (hours+":"+minutes+":"+seconds)
        sec++;   
    },100)
}
function stopBtn(){
    clearInterval(clock)
    isTimeRunning=false
}
function resetBtn(){
    hour=0;
    min=0;
    sec=0;
    time.textContent="00:00:00";
    clearInterval(clock)
    isTimeRunning=false;
}