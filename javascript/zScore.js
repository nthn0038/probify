// Z-score
const zBtn = document.querySelector('.btn1');
const x = document.querySelector('.forx1')
const zMean = document.querySelector('.formean1')
const sv = document.querySelector('.forsv1');
const result1 = document.querySelector('.result1');

zBtn.addEventListener('click', () => {
    const xNum = eval(x.value);
    const zMeanNum = eval(zMean.value);
    const svNum = eval(sv.value);

    let answer = (xNum - zMeanNum) / svNum;

    if (answer === answer) {
        result1.innerHTML = answer.toFixed(2);
    } else {
        result1.innerHTML = "Input Error";
    }

});

// Z-score with Large Sample

const LzBtn = document.querySelector('.btn2');
const x2 = document.querySelector('.forx2')
const zMean2 = document.querySelector('.formean2')
const sv2 = document.querySelector('.forsv2');
const n = document.querySelector('.forn');
const result2 = document.querySelector('.result2');

LzBtn.addEventListener('click', () => {
    const xNum = eval(x2.value);
    const zMeanNum = eval(zMean2.value);
    const svNum = eval(sv2.value);
    const nNum = eval(n.value);
    
    const answer = (xNum - zMeanNum) / (svNum/Math.sqrt(nNum));

    if (answer === answer) {
        result2.innerHTML = answer.toFixed(2);
    } else {
        result2.innerHTML = 'Input Error';
    }


});