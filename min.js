let lights =['redd', 'yellow', 'green'];
let index =0;

function updateLight(){
    lights.forEach(color =>{
        document.getElementById(color).classList.remove('on');
    });

    document.getElementById(lights[index]).classList.add('on');
    index = (index + 1 ) % lights.length;

}
setInterval(updateLight, 2000); 
updateLight();