const svBtn = document.querySelector('.button');
const sv = document.querySelector('.Sv');
const result = document.querySelector('.result');

sv.addEventListener('keypress', (e) => {
    if(e.key ==='Enter') {
        const svVal = eval(sv.value);

        const sqrt = Math.sqrt(svVal);
        
        if (sqrt === sqrt) {
            result.innerHTML = sqrt.toFixed(2);
        } else {
            result.innerHTML = 'Input Error';
        }
    }
})

svBtn.addEventListener('click', () => {
    const svVal = eval(sv.value);
    
    const sqrt = Math.sqrt(svVal);
    
    if (sqrt == sqrt) {
        result.innerHTML = sqrt.toFixed(2);
    } else {
        result.innerHTML = 'Input Error';
    }
});
