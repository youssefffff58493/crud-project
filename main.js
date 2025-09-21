let title = document.getElementById('title')
let price = document.getElementById('price')
let taxes = document.getElementById('taxes')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let total = document.getElementById('total')
let count = document.getElementById('count')
let category = document.getElementById('category')
let submit = document.getElementById('submit')

  
let mood ='create'
let tmp;

function getinput(){
    if(price.value != ' '){
        let result = (+price.value + +taxes.value + +ads.value)- +discount.value
        total.innerHTML=result;
        total.style.background='green'
    }
}

//create object
let datapro;
if (localStorage.pproduct != null){
    datapro = JSON.parse(localStorage.pproduct)
}else{
    datapro =[];
}
readdata()

submit.onclick=function(){
    let object ={
        title : title.value,
        price : price.value,
        taxes :taxes.value,
        ads :ads.value,
        discount : discount.value,
        total : total.innerHTML,
        count : count.value,
        category : category.value
    }

if (title.value && price.value && category.value != '' && object.count <100){
if (mood === 'create'){
if (count.value >1){
    for (let i = 0 ; i<count.value ; i++){
        datapro.push(object)
    }
}else{
    datapro.push(object)

}
}else{
    datapro[tmp]=object;
    count.style.display='block'
    getinput()
    total.style.background='brown'
    submit.innerHTML='create'
    
} 
   cleardata ()
}







     
    localStorage.setItem('pproduct',JSON.stringify(datapro))
    console.log(object)
    
    readdata()
    
}

//clear 
function cleardata (){
 title.value = '';
 price.value = '';
 taxes.value = '';
 ads.value = '';
 discount.value = '';
 total.innerHTML = '';
count.value = '';
category.value = '';
}

//read data

function readdata() {
    let table ='';
    for (let i=0;i<datapro.length;i++){
        table+=`
         <tr> 
                <td>${i}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discount}</td>
                <td>${datapro[i].total}</td>
                <td>${datapro[i].category}</td>
                <td><button onclick="update(${i})" id="update">update</button></td>
                <td><button onclick="deletedata(${i})"  id="delete">delete </button></td>
                
            </tr>
        
        `
        
    }

document.getElementById('tbody').innerHTML=table;
let deleeete = document.getElementById('deletebtn')
if (datapro.length >0){
    deleeete.innerHTML =`
    <button onclick="deleteall()" id="deletebtnn">delete all (${datapro.length}) </button>
    `
}else {
    deleeete.innerHTML = "";
}
}
readdata()


//delete data
function deletedata(i){
datapro.splice(i,1)
localStorage.pproduct=JSON.stringify(datapro)
readdata()
}

//deleteall

function deleteall(){
    datapro.splice(0)
    localStorage.clear()
    readdata()
}


//update
function update(i){
title.value = datapro[i].title
price.value = datapro[i].price
taxes.value = datapro[i].taxes
ads.value = datapro[i].ads
discount.value = datapro[i].discount
category.value = datapro[i].category
getinput()
count.style.display='none'
submit.innerHTML='update'
mood='update'
tmp=i;
this.scroll({
        top:0,
        behavior:"smooth"
    })
}






// search
let searchmood ='category'
function getsearch(id){
  let search =  document.getElementById('search')
  
search.focus()
if (id =='category') {
    searchmood='category'
    search.placeholder='search by category'
} else {
    searchmood='title'
    search.placeholder='search by title'
}
search.value='';
readdata()
}

/// search data function

function searchdata(value){
    let table ='';
if (searchmood =='category'){
    for (let i = 0 ; i < datapro.length ; i++){
       if (datapro[i].category.toLowerCase().includes(value)){

table =`
         <tr> 
                <td>${i}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discount}</td>
                <td>${datapro[i].total}</td>
                <td>${datapro[i].category}</td>
                <td><button onclick="update(${i})" id="update">update</button></td>
                <td><button onclick="deletedata(${i})"  id="delete">delete </button></td>
                
            </tr>
        
        `
    }




       }

    } else{


for (let i = 0 ; i < datapro.length ; i++){
       if (datapro[i].title.toLowerCase().includes(value)){

table =`
         <tr> 
                <td>${i}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discount}</td>
                <td>${datapro[i].total}</td>
                <td>${datapro[i].category}</td>
                <td><button onclick="update(${i})" id="update">update</button></td>
                <td><button onclick="deletedata(${i})"  id="delete">delete </button></td>
                
            </tr>
        
        `
    }




       } 
        
    }


document.getElementById('tbody').innerHTML=table;

       }

     
 






