const myDate = document.getElementById("myDate");
myDate.max = new Date().toISOString().split("T")[0];
const calculate = document.querySelector("button");

calculate.addEventListener("click",()=>{
    let birthdate = new Date(myDate.value);
    let y1 = birthdate.getFullYear();
    let m1 = birthdate.getMonth();
    let d1 = birthdate.getDate();

    let today = new Date();
    let y2 = today.getFullYear();
    let m2 = today.getMonth();
    let d2 = today.getDate();

    let d3,m3,y3;

    y3 = y2-y1;

    if(m2>=m1){
        m3 = m2-m1;
    }
    else{
        y3--;
        m3 = 12+m2 -m1;
    }
    if(d2>=d1){
        d3 = d2-d1;
    }
    else{
        let daygap = datecalculator(y1,m1);
        m3--;
        d3 = daygap+d2 -d1;



    }
    if(m3<0){
        m3 = 11;
        y--;
    }

    let datecalculator = function(year,month){
        return new Date(year,month,0).getDate();

    }

    // the result

    const result = document.querySelector(".resultInput");
    result.innerHTML = `You are <span>${y3}</span> Years , <span>${m3}</span> Months And <span>${d3}</span> Days`
    
})