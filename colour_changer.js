const click = document.querySelectorAll('.button');
const body = document.body;
click.forEach(function(button){
    button.addEventListener('click',function(e){
        if(e.target.id==='one'){
            document.body.style.backgroundColor = 'grey';
        }
        else if(e.target.id === 'two'){
            document.body.style.backgroundColor = 'white';
        }
        else if(e.target.id === 'three'){
            document.body.style.backgroundColor = 'blue';
        }
        else if(e.target.id === 'four'){
            document.body.style.backgroundColor = 'yellow';
        }
    });
});