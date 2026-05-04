var input = document.getElementById("nameInput");
var btn = document.getElementById("btn");
var output = document.getElementById("output");

btn.addEventListener("click",function(){
    output.innerText=input.value;
})

var num1 = document.getElementById("num1");
var num2 = document.getElementById("num2");
var sumBtn = document.getElementById("sumBtn");
var result = document.getElementById("result");

// sumBtn.addEventListener("click",function(){
//     result.innerText=num1.value+num2.value;
// })

sumBtn.addEventListener("click",function(){
    var sum = parseInt(num1.value)+parseInt(num2.value);
    result.innerText=sum;
})


var text1 = "Shkolla digjitale ma e mira";
var result1 = text1.search("ma e mira");
document.getElementById("result1").innerHTML = result1;



var text2 = "Shkolla digjitale ma e mira";
var result2 = text2.replace("ma e mira","ma e forta");
document.getElementById("result2").innerHTML = result2;



var text3 = "cat,dog,cat,bird";
var result3 = text3.match(/cat/g);
document.getElementById("result3").innerHTML = result3;




var text4 = "Shkolla digjitale ma e mira";
var result4 = text4.match(/i/g);
document.getElementById("result4").innerHTML = result4;



var text5 = "Shkolla digjitale ma e mira ne bote dhe c ";
var result5 = text5.match(/[abc]/g);
document.getElementById("result5").innerHTML = result5;

var text6 = "Shkolla digjitale ma e mira ne bote dhe c dhe eshte nje nder 213 shkollat me te mira";
var result6 = text6.match(/[0-9]/g);
document.getElementById("result6").innerHTML = result6;


var text7 = "My school is the best school in the world";
var result7=text7.match(/best|school/g);
document.getElementById("result7").innerHTML=result7;

var text8="213 d";
var result8=text8.match(/\d/g);
document.getElementById("result8").innerHTML=result8;



var text9 = "My school is the best school in the world";
var result9=text9.match(/\s/g);
document.getElementById("result9").innerHTML=result9;

var text10 = "Heeeeyyyyy qysh jeeeee eeee";
var result10=text10.match(/e+/g);
document.getElementById("result10").innerHTML=result10;

var text11 = "so i hope well see again soon s";
var result11 = text11.match(/so*/g);
document.getElementById("result11").innerHTML=result11;

var text12="helloooo hello hello";
var result12 = text12.match(/o{3}/g);
document.getElementById("result12").innerHTML=result12;

var text13="helloooo helloooo helloooooo hello";
var result13 = text13.match(/o{3,5}/g);
document.getElementById("result13").innerHTML=result13;

var text14 = "bestfriend boyfriend, girlfriend";
var result14 = text14.match(/end$/g);
document.getElementById("result14").innerHTML=result14;

var text15 = "bestfriend boyfriend, girlfriend";
var result15 = text15.match(/\b\w*end\b/g);
document.getElementById("result15").innerHTML=result15;


var text16 = "bestfriend boyfriend, girlfriend";
var result16 = text16.match(/^best/g);
document.getElementById("result16").innerHTML=result16;