const meanBtn = document.querySelector(".meanbtn");
const forx = document.querySelector('.forx');
const forPx = document.querySelector('.forPx');
const result = document.querySelector('.result');

meanBtn.addEventListener('click', () => {

    // Convert Array String to Array Number

    let arrX = forx.value.split(',');
    let numX = []

    for (let i = 0; i < arrX.length; i++ ) {
        numX.push(parseInt(arrX[i]));
    }

    let arrPx = forPx.value.split(',');
    let numPx = [];

    for (let i = 0; i < arrPx.length; i++) {
        numPx.push(eval(arrPx[i]));
    }

    // 

    // let result1 = [];
    // let result2 = [];

    // for (let i = 0; i < numX.length; i++) {
    //     result1.push((numX[i]));
    // }

    // for(let i =0; i < numPx.length; i++) {
    //     result2.push(numPx[i]);
    // }

    // Getting Answer

    const answer = numX.map((value,index) => value*numPx[index])
    
    function summation(number) {
        let answer = 0;
    
            for(let i = 0; i < number.length; i++) {
                answer += number[i];
            }
        return answer;
    }
    
    const added = eval(summation(answer));
    console.log(added);
    
    if (added == added) {
        result.innerHTML = added.toFixed(2);
    } else {
        result.innerHTML = 'Input Error';
    }

});

