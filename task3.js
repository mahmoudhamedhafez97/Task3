/////////////////////one///////////////////////////////
/*
It will print:
20
10
5

explain : "every console.log will print  variable 'x' at his scope "


///////////////////Two////////////////////////////////
firstly : js will hoist function and var declaration
 at top of code

 then will call test function and print:
 undefinded
 because variable value not assigned yet

 if we replace var with let will be an initialization error

 ////////////////three////////////////////////////////
it will print :
Done

Explain: at exprition step one it found 0||"js" => "js"
so ex will be ("js"&& null || "done")
"js && null => null"
so ex will be (null|| "done ") =>Done


///////////////four//////////////////////////////
const arr=[1,2,3];
const new_arr=[...arr,4];
console.log(arr);
console.log(new_arr);



///////////////five/////////////////////////////////
function first_duplicat(arr)
{
    const arr2=[];

    for (const element of arr) {
        if(arr2.includes(element))
            return element;
        arr2.push(element);
    }
    return null;
}

console.log(first_duplicat(arr));
////////////////////////Six//////////////////////////

var str=prompt("Enter text");

new_str(str);
function new_str(str){
str=str.replaceAll(/\s+/g," ");
const arr=str.split(" ");


for (const element in arr) {

   arr[element]=arr[element].replace(arr[element].charAt(0),arr[element].charAt(0).toUpperCase());
}
str=arr.join(' ');
console.log(str);
}

/////////////////////////Seven///////////////////////////////////
function test_email(str)
{
let reg=/^\S+@\S+\.(com|net)$/;
return reg.test(str);

}
 console.log(test_email("mjhjs@hhdhs.et"));

 ///////////////////////// 11 //////////////////////////////////
 var str ="java svrept is A";

most_repeted(str);
function most_repeted(str){
str=str.toLowerCase();
str=str.replaceAll(" ","");
const arr = str.split('');
console.log(arr);
const result = new Map();
let i = 0;
do {
let item = arr[i];
if (result.has(item)) {
result.set(item, result.get(item) + 1);
} else {
result.set(item, 1);
}
i++;
} while (i < arr.length);

 var sort_arr= [...result.entries()].sort((a, b) => a[1] - b[1])

console.log(sort_arr[sort_arr.length-1][0]);
}
////////////////////////////////////////////////////////////////

////////////////////12/////////////////////////////////////////

var str="i love programming and sport";

console.log(largest_word(str));
function largest_word(str)
{

str=str.toLowerCase();
var arr=str.split(' ');
var index_of_largest=0;
for (const key in arr) {
    if(arr[key].length>arr[index_of_largest].length)
        index_of_largest=key;
}
return arr[index_of_largest];

}

/////////////////15//////////////////////////////////////////////

function revesed_str(str){
var rev_str="";
for(let i=str.length-1;i>=0;i--)
{
rev_str+=str.charAt(i);
}
return rev_str

}
var str="i love programming and sport";
console.log(revesed_str(str));

//////////////////18////////////////////////////////////////////////
will print 

5

7
