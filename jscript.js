//=======================mode=============

// let mode = "light";
// let color;

// if(mode === "dark"){
//     color="black";
// }
// else{
//     color="white"
// }

// console.log(color)
//==============if-else statement=================================
// let n=26;

// if(n%2==0){
//     console.log("even");
// }
// else{
//     console.log("odd")
// }


// let r=prompt("student marks:")
//  if(r>=33 || r<=80){
//     console.log("pass")
//  }
//  else{
//     console.log("fail");
//  }
// ===================operator============
//  let a=99;
//  let b=99;

//  console.log("addition",a+b);
//  console.log("expo",a**b);
//  console.log("modo",a%b);
//  console.log("div",a/b);
//  console.log("mul",a*b);
//  console.log(a!=b);


// =============ARRAY IN JS==COLLECTION of items-linear 

// let marks=[67,89,89,76,47];
// console.log(marks)
// console.log(marks.length);


// let god=["radha","sevya"]
// console.log(god)


// ===================loops in js=============================

/*for(let count=1; count <=10; count++){
    console.log("radha krishna");
}
console.log("loop has ended")*/

// ========calvulate sum of 1 to 5============
// let sum =0;
// let n=6;
// for(var i=1;i<=n; i++){
// sum= sum +i;
//  }
//  console.log(sum)
//  console.log(i)
//   console.log("loop has ende")
// 
//================do while===============
// let i=1;
// do{
//     console.log("i",i);
//     i++
// }while(i<=5);

//=====for loop================
//let sum=0;
// let n=prompt("enter the value of n:");
// n=Number.parseInt(n)

// for(let i=0; i<n; i++){
//    sum += (i+1)
// }
// console.log("sum of first"  +  n  +  "natural number is "+sum);


// ==================FOR OF loop=================
// let str="apnacollege";
// let size=0;
// for(let i of str){
//     console.log(i)
//     size++;
// }
// console.log("string size =",size)

// 
// ===================array===============

// let arr=[23,34,5,78,8,98,9]
// let a;
// do{
//     a=prompt("enter the number");
//     a=Number.parseInt(a);
//     arr.push(a);
// }while(a != 0);

// console.log(arr);

// ==================== for loop practice set=====================
// let num=[3,45,66,78,9]
// for(let i=0; i<num.length; i++)
// console.log(num[i])

// let num=[3,45,66,78,9]
// num.forEach((element)=>{
//     console.log(element);
//     console.log(element*element)
// })
// ====================practice set=====================

// let name="HARRAY"
// let arr=Array.from(name)
// console.log(arr)

// for(let i of name){
//     console.log(i)
// }

// let nm="HARRAY"
// for(let i in nm){
//     console.log(i)
// }

// // let number=prompt("enter your number")
// number=Number.parseInt(number)
// if(number>4){
//    location.href="https://google.com"
// }

// let c=prompt("enter the color name that u want")
// document.body.style.background=c;

// let a=("harry");
// let b=6;
// console.log(a+b)

// const a={
//     name:"harry",
//     saction:1,
// }
// // a["friend"]="ruchi"
// // a["name"]="lovish"
// console.log(a['name']);
// =======================function=====================

// function multi(a,b){
// console.log(a*b);
// }
// multi(12,5);

// ===============arrow function===================================
// var add = (a,b)=>{
//     console.log(a*b)
// };
// add(2,3);

// ======================for finding even number from the string===========
// function countvowels(str){
// let count=0;
// for(const char of str){
//     if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
//     count++;
//     }
// }
// console.log(count);
// }
// countvowels("apnacollege");

// ========================= squre of value====================================
// let nums=[2,3,4,5,6,7];
// nums.forEach((val)=>{
//     console.log(val*val);
// });

// =======================for of loop==============================

// let name="ruchiyadav";
//  let size=0;
// for( let str of name){
//     console.log(str.replace("c","h"));
//     size++;
// }
// console.log("size of the str",size);

// ==================string concatination===========
// let fn="ruchi";
// let fullnme="yadav ";
// let friend="anamika ";
// let sukkha="pramod";
// let fillname=fn.concat(fullnme, friend,sukkha)
// console.log(fillname);

// =======================reduce function======================
// let nums=[2,3,4,5,6,7];
// let evenarray=nums.reduce((res,curr)=>{
//    return res+curr;
// });
// console.log(evenarray);

// let arr=[2,4,5] 
//  let n =arr.reduce((x1 ,x2)=>{
//     return x1 + x2
// })
// console.log(n)

// =======================map function======================
// let nums=[2,3,4,5,6,7];
// let newarray=nums.map((val)=>{
//    return val*val;
// });
// console.log(newarray);

// let Ar=[20,423,50,67,89,90] 
//  let A = Ar.map((x)=>{
//     return x*x
// })
// console.log(A)

// =======================filter function======================
// let nums=[2,3,4,5,6,7];
// let evenarray=nums.filter((val)=>{
//    return val%2===0;
// });
// console.log(evenarray);

// let nums=[2,3,4,5,6,7];
// let oddarray=nums.filter((val)=>{
//    return val%2!==0;
// });
// console.log(oddarray);

// let ar=[20,423,50,67,89,90] 
//   r =ar.filter((x)=>{
//     return x%10==0
// })
// console.log(r)



// =======================mini game that only i play so just ignore it ==================

// let number=Math.random() *100;
// number=Number.parseInt(number);
// let input;
// score=100;

// while(input != number){
//     score=score-1;
//     input=prompt("enter the number");
//     if(input==number){
//         console.log("congratulation you guess the right number")
//         console.log(`congratulation you guess the right number in ${100-score} chances`);  
//     }
//     else if(input > number && input<100){
//         console.log("your number is greater than the actual number")
//     }

//     else if(input<number && input>0){
//         console.log("your number is smaller than the actual number")
//     }
//     else{
//         console.log("enter the number between 1 to 100")
//     }
// }
// ======================snake water gun============================

// let user=prompt("entr Snake,Water,Gun")
// let cpuI= Math.floor(Math.random() * 3);
// let cpu=["snake","water","gun"][cpuI]

// const match = (cpu,user)=>{
//     if(cpu === user){
//         return 0
//     }
//     else if(cpu ==="snake" && user==="water"){
//       return cpu;
//     }
//     else if(cpu ==="snake" && user==="gun"){
//         return user;
//       }
//     else if(cpu ==="water" && user==="snake"){
//         return user;
//       }
//     else if(cpu ==="water" && user==="gun"){
//         return cpu;
//       }  
//     else if(cpu ==="gun" && user==="snake"){
//         return cpu;
//       }
//     else if(cpu ==="gun" && user === "water"){
//         return user;
//       } 
// }
// ==============================game===================
// let number=35;
//  let usernum=prompt("gusses the right number:");
//   while(number != usernum){
//      usernum=prompt("you gusses the wrong number pls try again");
//   }  
//    console.log("congratulation you won the game");

//====================aaj ke liye  bs itna hi guys milte hai hamari next video me============just chill yr itti si to jaan hai=======


// set(function() {
//     document.querySelector("#bulb").addEventListener.toggle("bulb")
// },300);
// =================asynchronous==============
// console.log("start");
//  setTimeout(function(){
//      console.log("hey i am good")
//  } ,3000);

// console.log("end")

// ===================callback==========
// function loadscript(src,callback){
//     var script;
//     script.src=src;
//     script.onload=function(){
//         console.localStorage(" loaded script with src"+src)
//     }
//      document.body.appendChild(script);
//      callback();
// }

// function hello(){
//     console.log("hello everyone")
// }
// loadscript("https://google.com",hello)

// let promise1=new Promise((resolve,reject)=>{
//     alert("hello");
//     console.log("one")
//     resolve(34)
//     // reject("i am an error");
// })
// setTimeout(function(){
//     console.log("hello two")
// },3000);

// let promise2=new Promise((resolve,reject)=>{
//     alert("hello");
//     console.log("one")
//     // resolve(34)
//     reject("error")

// })
// ============================

// let promise1=new Promise((resolve,reject)=>{
//         console.log("promise pnding");
//   setTimeout(()=>{
//     console.log("i am resolved")
//     resolve(true)
//   },2000) ;
// })     

// let promise2=new Promise((resolve,reject)=>{
//     console.log("promise pnding");
// setTimeout(()=>{
// console.log("i am rejected")
// },2000) ;
// }) 

// promise1.then((val)=>{
//     console.log(val)
// })

// promise2.then((val)=>{
//     console.log(val)
// })
// promise2.catch((error)=>{
//     console.log("some error is occured")
// })

// let promise3=new Promise((resolve,reject)=>{
//     console.log("radhe radhe")
//     setTimeout(()=>{
//         resolve(23);
//         console.log("i am resolve")
//     },2000)
// })

// promise3.then((value)=>{
// console.log(value)
// })


//===================fetch api==========================
//   function api(){
//     let p1=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve(10);
//         console.log("this is ruchi")
//     },2000)
// }).then((val)=>{
//     console.log(val)
// })
// }
// let data=api()
// console.log(data)
  //=========================ps 10===small project using bootstrap clase and =========== 
//  let p =fetch("");
//  p.then((value1)=>{
//   let value1=value1.json();
//   console.log(value1);
//   console.log(value1.status);
//   console.log(value1.ok);
//  }).then((val2)=>{
//   console.log(val2);
//  })


 //another way to write the similar fetch api code
//  let r=fetch("");
//  r.then((response)=>{
//   console.log(response.status);
//   console.log(response.ok);
//   return response.json();
//  }).then((vale2)=>{
//   console.log(vale2)
//  })


//let api="https://";



//=====================hacker man=============================

// let a=[
//      "initilizing hack tool.......",
//      "connecting to facebook........",
//      "connecting to server........",
//      "connection faild Retrying........",
//      "connecting to the server........",
//      "cnnected Succesfully........",
//      "username i am hary........",
//      "Trying brust force........",
//      "200k password tried........",
//      "match not found........",
//      "another 200k password tried........",
//      "match not found........ ",
//     "another 200k password tried...",
//      "match  found.....",
//      "accesing account....",
//      "Hack Succesfully...."
// ]

// const sleep = async(seconds)=>{
//   return new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//       resolve(true)
//     },seconds*1000)
//   })

// }
// const showhack=async(message)=>{
//   await sleep(2);
//   text.innerHTML=text.innerHTML+message 
// }

// (async ()=>{
//   for(let i=0;i<a.length;i++){
//     await showhack(a[i])
//   }
// })()

// ======================================================================

// let a={
//   name:"harry",
//   language:'js'

// }
// console.log(a)


// let p={
//   run: ()=>{
//     alert('run')
//   }
// }
// p.__proto__={
//   name:"jackiy"
// }
// a.__proto__=p
// a.run()
// console.log(p.name)

//===================rest parameter=====================
// function sum(...args){
  // let result=0;
  // for(i=0;i<args.length;i++){

  //   result+=args[i];
  // console.log(args)
  // }
  // console.log(result)
// }
// sum();
//
//==========================hoisting============
// console.log(a)
// getdata()
// function getdata(){
//    console.log("radhe")

// }
// var a=3;
//=================================
// console.log(k);
// var k=()=>{
//   console.log("hare krishna");
// }
// console.log("krishna");




// function add(b,a=3,c=4){
//   console.log(b+a+c);
// }
// add(4)


// let userone={
//    name:"ruchi",
//    clg:"adina"
// }
// console.log(userone.name)
// let usertwo=userone;
// console.log(usertwo.name)

// usertwo.name="anamika";
// console.log(userone.name)
// console.log(usertwo.name);
//=======================
//===========================
// class Complex{
//   constructor(real,imagenary){
//     this.real=real;
//     this.imagenary=imagenary;
//   }

//   add(num){
//     this.real=this.real +num.real;
//     this.imagenary=this.imagenary +num.imagenary
//   }
//     get real(){
//       return this._real;
//     }

//     get imagenary(){
//       return this._imagenary;
//     }

//     set real(newreal){
//       return this._real;
//     }

//     set imagenary (newimag){
//       return this._real;
//     }
  
//}
//===========================
// class Complex{
//   constructor(real,imagenary){
//     this.real=real;
//     this.imagenary=imagenary;
//   }

//   add(num){
//     this.real=this.real +num.real;
//     this.imagenary=this.imagenary +num.imagenary
//   }
// }

// let a=new Complex(5,8)
// let b=new Complex(2,3)
// a.add(b)
// console.log(`${a.real} + ${a.imagenary} i ` )

//====================================
  //  class Human{
  //   constructor(name,favfood){
  //     this.name=name;
  //     this.favfood=favfood;
  //   }
  //   work(){
  //     console.log(`${this.name} + is working on reputed company`)
  //   } 

  //  }

  //  class Student extends Human{
  //   work(){
  //     console.log(`${this.name} student is working`);
  //     super.work();
  //   }
    
  //  }

  //  let o=new Student("harry","jo man kare bhai")
  //  o.work()
  //  console.log(o instanceof Human);


  //=====================today==================

//   for( let i=1; i<=5; i++){   
//     setTimeout(()=>{
//       console.log(i);
//     });
//   }

  //  for( var i=1; i<=5; i++){   //doubt 
  //   setTimeout(()=>{
  //     console.log(i);
  //   },6000);
  
  // }

// var person={
// firstname:"ruhi",
// lastname:"hey",
// age:20
//     }

//    for(let i in person){
//       console.log(i,person[i])
//     }

//     var data={
//       firstname:"siya",
//       lastname:"yadav",
//       age:20
//           }
//         console.log(data.firstname,data.lastname,data.age)


// let arr=[2,3,4,5,6,7,2,8,8]
// for(let array of arr){
//   console.log(array)
// }


// let r="helloeveryone"
// for(let ar of r){
//   console.log(ar)
// }

// var k= 0;
// while(k<10){
//   console.log(k)
//   k++;
// }


// var g=10;
// do{
//   g++
//   console.log(g);
// }while(g>20);
//====================================================
//  function round(){
//   var x=1;
//   if(true){
//      var x=4;
//      console.log(x);
//   }
//   console.log(x)
// }
// round()

// function same(){
//   let x=1;
//   if(true){
//      let x=4;
//      console.log(x);
//   }
//   console.log(x)
// }
// same()

// function outer(){
// let a="harray"
//   function outer1(){
//     let r="ruchi"
//     console.log(r);
//     console.log(a)
    
//     function inner(){
//       let s=5;
//       console.log(s)
//       console.log(r);
//       console.log(a)
//     }
//     inner()
// }
// outer1()
// console.log(a)
// }
// outer();

// let btn1=document.querySelector(".btn");
// btn1.addEventListener("click",function(evt){
//   console.log(evt)
//     console.log(evt.target)
//     console.log(evt.type)
//      console.log("button was clicked")
//      alert("button was clicked")
// })

// //==============another way==================
// let btn=document.querySelector(".btn");
// btn.onclick=()=>{
//   alert("button was clicked")
//   console.log("button was clicked

// let a={
//   name:"unknown"
// };
// let b="name";
// console.log(a.b);
// console.log(a[b]);

// const Z= "b"+"a"+ +"a";
// console.log(Z);


// const r= "b"+ +"a"+ +"a";
// console.log(r);

// const a=()=>10;

// console.log(a(20));

// let squre=n=>n**2;


// const cube=n=>{
//   console.log('cube');
//   console.log( n**3);
// }
// cube(4)
// console.log(cube(3));

// const temp1=(one,two)=>one**two;
// console.log(temp1(2,3));

// const temp2=(one,two)=>{
//   console.log(one);
//   console.log(two);
// }

// console.log(temp1(21,3));
// console.log(temp2(12,34));
// console.log(squre(10));

// let x = 28;
// x += 11;
// x+= 12;
// console.log(x);

// let y=66;
// y -= 12;
// console.log(y);


// const a ="johhgh";
//  first();

// function first(){
//   const b ="hello";
//   second();


//   function second(){
//     const c ="hii";
//     third();
//   }
// }

//  function third(){
//   const d="heyy";
//   console.log(d+c+b+a);
//  }


// var a =10;
// {
//   var a =19;
//   console.log(a+102)
// }
//  console.log(a)

//  const c=()=>{
//   if(a){
//   let d=99;
//     var e=100;
//   }
//   console.log(d);
//   console.log(e)
//  }

//c();



//  const jonas={
//   firstname:"jonas",
//   year:23,
// address:"sihora",
// "89":"siho",
//  }
// for( let key in jonas){
//   console.log(key,jonas[key]);
//  }
// console.log(jonas.firstname);


//  const name="ruchi"
// const jonas={
//   firstname:"jonas",
//     year:1991,
//   calcAge: function (){
//    console.log(this);
//    console.log(this.year)
//    console.log(name);
//    },
//    address:()=>{
//     console.log(this);
//     console.log(this.name);
//    }
//   };
//   jonas.calcAge()
//   jonas.address()
  // console.log(year);

//    greet:function() {
//      console.log(this);
//      console.log(`hey ${this.firstname}`)
//     console.log(`hey ${this.year}`)
//    },
//  };
//  console.log(`hey ${this.firstname}`)
//  jonas.greet();


// var firstname="matilda";
// const jonas={
//   firstname:"jonas",
//   year:1991,
// }


//  let age=30;
//  let oldAge=age;
//  age=31;
//  console.log(age);
//  console.log(oldAge);

//  const me={
//   name:"jonas",
//   Aage:30,
//  }

//  const friend=me;
//  console.log("friend:" ,friend);
//  friend.age=27;
//  me.city='sagar'
//  console.log("friend:" ,friend);
//  console.log("me",me);


// const url="";
// const para=document.querySelector("#para");
// const btn=document.querySelector("#btn");

// const getfact=async()=>{
// console.log("getting data.......");
// let response= await fetch(url);
// console.log(response);
// let data= await response.json();
// para.innerText=data[0].text;
// }
// btn.addEventListener("click",getfact);

// let p= new Promise((resolve,reject)=>{
//   setTimeout(()=>{
//     console.log("resolved after two second")
//     resolve(56);
//   },2000)
// })
// p.then((val)=>{
//   console.log(val);
//   let p2=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//       console.log("resolved after three second")
//       resolve(6);
//     },3000)
//   }).then((val)=>{
//     console.log(val)
//     console.log("now we are done")
// })
// })

// function check(a=3,b){
//   console.log(a+b);
// }
// check()
//=================================swaping two value========================
// let x=23;
// let y=12;

// console.log("before swaping the value",x);
//  console.log("before swaping the value",y)
//  x=x+y; //23+12=45
//  y=x-y; //45-12=23
//  x=x-y //

// console.log("after swaping the value",x);
 //console.log("after swaping the value",y);

//  let x=23;
// let y=12;
// x=y^x;
// y=x^y;
// x=x^y;
// console.log("after swaping the value",x);
// console.log("after swaping the value",y);

//x-or same par 0 deta hai aur different par 1 like  1+1=0   1+0=1 got it

//=====================finding big number in the given array===============
// let big=output.reduce((pre,curr)=>{
//  return pre>curr?pre:curr;
// })
// console.log(big);

// we can accses all the variable
// let x=12;
// var y=34;
// const z=23;
//  function r()  {
//  console.log(x,y,z);
//  }
//  r();


// let r=()=>{
// var x=12;
// var y=34;
// const z=23;
// }

// console.log(x)