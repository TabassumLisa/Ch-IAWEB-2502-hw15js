let turnOn = document.querySelector('.turn_on');

let light = document.querySelector('.img');

let turnOff =  document.querySelector('.turn_off');

let toggle =  document.querySelector('.toggle');


turnOn.addEventListener('click', function(){

    light.src = 'https://www.w3schools.com/js/pic_bulbon.gif'
});

turnOff.addEventListener('click', function(){

    light.src = 'https://www.w3schools.com/js/pic_bulboff.gif'
});

toggle.addEventListener('click', function(){

    if (light.src == 'https://www.w3schools.com/js/pic_bulboff.gif') {
        light.src = 'https://www.w3schools.com/js/pic_bulbon.gif'
        
    } else {
        light.src = 'https://www.w3schools.com/js/pic_bulboff.gif'
    }
});


let successBtn  = document.querySelector('.success_btn');
let layout  = document.querySelector('.layout');
let closeBtn  = document.querySelector('.close_btn');

successBtn.addEventListener('click', function(){
    layout.classList.add('active')   
})

closeBtn.addEventListener('click', function(){
    layout.classList.remove('active')   
})