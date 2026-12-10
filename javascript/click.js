const mean = document.querySelector('.meanbox')
const variance = document.querySelector('.variancebox');
const SV = document.querySelector('.svbox')
const zScore = document.querySelector('.z-scorebox')
const area = document.querySelector('.areabox');

mean.addEventListener('click', () => {
    location.href = 'calculators/meancalculator.html';
});

variance.addEventListener('click', () => {
    location.href = 'calculators/variance.html';
});

SV.addEventListener('click', () => {
    location.href = 'calculators/standarddeviation.html'
});

zScore.addEventListener('click', () => {
    location.href = 'calculators/zScore.html'
});

area.addEventListener('click', () => {
    location.href= 'calculators/AreaFinder.html';
});