const varBtn = document.querySelector('.button');
const forX = document.querySelector('.forx');
const forPx = document.querySelector('.forpx');
const forMean = document.querySelector('.formean');
const result = document.querySelector('.result');

varBtn.addEventListener('click', () => {

        const strX = forX.value.split(',');
        const numX = [];

        for(let i = 0; i < strX.length; i++) {
            numX.push(parseInt(strX[i]));
        }

        const strPx = forPx.value.split(',');
        const numPx = [];

        for(let i = 0; i < strPx.length; i++) {
            numPx.push(eval(strPx[i]));
        }

    // Compute Every X index to corresponding Px index

        const X = [];
        const Px = [];

        for(let i = 0; i < numX.length; i++) {
            X.push((numX[i]*numX[i]));
        }


        for(let i = 0; i < numPx.length; i++) {
            Px.push(numPx[i])
        }

        const multiplied = X.map((value,index) => {
            return value*Px[index]
        })

        const sumOfAllMultiplied = (multipled) => {
            let summed = 0;

            for (let i = 0; i < multipled.length; i++) {
                summed += multiplied[i];
            }
            
            return summed;
        }

        const summation = sumOfAllMultiplied(multiplied);

    // Compute the Variance

        const strMean = forMean.value;
        const numMean = eval(strMean);
        const sqrdMean = numMean*numMean;

        let answer = (summation - sqrdMean).toFixed(2);
        answer = Number(answer);
        
        // result.innerHTML = answer;

        if(answer === answer) {
            result.innerHTML = answer;
        } else {
            result.innerHTML = 'input Error'
        }
        
});