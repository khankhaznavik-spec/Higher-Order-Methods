// esa function jo apny arguement mai 1 ya ussy ziada functions as a arguement accept kery ya function return kery higher order function kehlata hai.


// Higher Order Methods =>
// function start(callBackFn){
// console.log(callBackFn);

// callBackFn("Mubashir kahn")

// }
// // ye hogaya Higher Order Fun
// start(function (name){
// console.log(name)
// })

// let bakItems = ["Cake","Sweets","Pasteries","Choclates","Nimko"]

// function bakeryFn(printBak){
//     // console.log(bakItems);
//     for (let i =0 ;i < bakItems.length; i++){
//         // console.log(bakItems[i]);
//        printBak(bakItems[i])
//     }
    
// }

// function bakItemsPrint(bakItems) {
//     console.log(bakItems);
    
// }
// bakeryFn(bakItemsPrint)

// ForEach ===>
// let nums = [1,2,3,5,6,8,9,4,15,7,13,12,11]

// nums.forEach((n)=>{
//     // console.log(n);
//  if(n % 2 == 0){
// console.log(n)
//    }
   
// })



// for (let i = 0; i < 100; i++) {
//     // console.log(i);
//     // !== yaha per odd Number ko ignore ker raha hai
//     if(i % 2  !== 0 ){
//         continue
        
//     }   
    
//   console.log(i);
// }

// Map
// let studentArr = ["Hammad","Zohaib","Qaser","Ayan","Ali"]

// let h2stu =studentArr.map((stu)=>{
//     // console.log(``);
//  return `<div class="box"><h2>${stu}</h2></div>`
// })
// console.log(h2stu);
// document.body.innerHTML =h2stu.join(" ")

// document.body.style.height=  "95vh"
// document.body.style.width= "98vw"
// document.body.style.display="flex"
// document.body.style.flexDirection="column"
// document.body.style.alignItems="center"
// document.body.style.justifyContent =  "center"
// document.body.style.fontSize =  "20px"




// let div=document.getElementsByClassName("box")
// let colors = ["red", "green", "blue", "purple", "orange"]
// for (let i = 0; i < div.length; i++) {
//     console.log(div[i]);
    
//   div[i].style.backgroundColor = colors[i]
  
//     div[i].style.padding = "10px"
//     div[i].style.borderRadius = "5px"
//     div[i].style.margin = "5px"
//     div[i].style.color = "white"
    
// }

// Filtration
// let nums= [1,2,6,4,9,3,46,,8,2,15,6,3,7,9,10]
// nums.filter((num)=>{
//   if (num % 2 == 0) {
//     console.log(num);
    
//   }
// })



// ======= Question Answers ======

// Higher Order Functions

// Higher Order Function kya hota hai?

// Ans = Esa funtion jo apney arrgument mai aik ya is se ziyada funtion ko accept kare "Higher Order Funtion" kehlata hai.

// Kya map() ek higher order function hai?

// Ans = G map aik "Higher Order Funtion" hai

// Kya forEach() value return karta hai?

// Ans =  Nahi forEach value return nahi kerta agar app return kerna chahegy bhi phir bhi value return nahi hogi

// Ek example do Higher Order Function ka.

//Ans = function start(cb){
// cb("Ali")

// }
// start(function (name) {
//  console.log("user name is", name)   
// })

// Callback function kya hota hai?

// Ans = Callback Function wo function hota hai jo kisi function ke arrgument mai diya jaye
// forExample
// function start(cb){
// cb("Ali")

// }
// start(function (name) {
//  console.log("user name is", name)   
// })

// Ek function banao jo dusre function ko parameter me le.

// function start(end){
// console.log();

// }

// start(end())


// filter() ka use kis liye hota hai?
// Ans = filter ka use hum arry mai se multiple element ke filtration ke liye use kertey hei
// reduce() ka basic purpose kya hai?

// Ans = reduce hamey current value or previous value ko concat ker ke deta hai

// find() aur filter() me kya difference hai?

// Ans = filter ka use hum arry mai se multiple element ke filtration ke liye use kertey hei OR find hum kisi aik element ke 

// map() aur forEach() me kya difference hai?

// Ans = map  hamey aik modified new "Arry" return kerta hai Or forEach itration ke liye use kertey hai or  forEach value return nahi kerta

// Array Higher Order Methods
// map()
// [1,2,3,4] array ke tamam numbers ko double karne ke liye map() use karo.

// Ans = let array = [1,2,3,4.25,16,5,49]
// let updatedarr = array.map((n)=>{
//     console.log(n*2);

// })

// Ek array of names ko uppercase me convert karo using map().

// Ans = let names = ["ali","ahad","shakoor"]
// let modifiedarr = names.map((name)=>{
// console.log(name.toUpperCase());

// })


// Prices array me har price me 10 add karo using map().

// Ans = let pricearr = [12,15,32,5,7,45]
// let modifiedarr =pricearr.map((n)=>{
// console.log(n+10);

// })

// Students names ke sath "Mr." add karo using map().

// Ans = let stunames = ["ali","ahad","shakoor"]
// stunames.map((student)=>console.log(`Mr ${student}`)
// )

// Numbers array ko square me convert karo.

//  Ans = let squarearr = [12,15,32,5,7,45]
//  squarearr.map((n)=>console.log(n*n))

// filter()
// [1,2,3,4,5,6] me se sirf even numbers filter karo.

// Ans = let nums =[1,2,3,4,5,6,2,10,13,15,46]
// nums.filter((nums)=>{
//     if (nums % 2 == 0){
//         console.log(nums);

//     }
// })

// Names array me sirf wo names filter karo jinki length 5 se zyada ho.

// Ans =  let namearr = ["ali","ahad","shakoor","shaid","sufyankhan"]
//  namearr.filter((namearr)=>{
// if(namearr.length > 5){
// console.log(namearr);

// }

// })

// Students me se passed students filter karo.
// Ans = let stunamearr = [{
//     name: "ahad"
// },
// {
//     name: "sufyan"
// }, {
//     name: "ali"
// }]
// stunamearr.filter((stuname) => {
//     // console.log(stuname)
//     if (stuname.name === "ahad" ){
        
//         console.log(stuname);
        
//     }

// })
// Negative numbers ko filter karo.
// Ans = let  nums = [1,2,5,-4,-5,4,-3,-12,15,46,89,-23]

// nums.filter((num)=>{
// // console.log(num);
// if (num < 0 ) {
//     console.log(num);
    
// }

// })


// forEach()
// Array ke tamam elements console me print karo using forEach().

// Ans = let arry = ["elem1","elem2","elem3","elem4"]
// arry.forEach((arr)=>console.log(arr))

// Ek fruits array ko numbering ke sath print karo.

// Ans = let fruits = ["mango","orange","banana","apple"]
// fruits.forEach((fru,index)=>{
// console.log(`${index +1}`,`${fru}`);

// })

// Users array me har user ko welcome message do.

// Ans =let users = ["ali","ahmad","aliraza","shakoor"]
// users.forEach((use)=>{
//     console.log(`Welcome ${use}`);
    
// })
// users.forEach((use)=>console.log(`Welcome ${use}`))
//     
    
// Ek array ka total manually forEach() se nikalo.

// Ans =let numsplus =[12,26,49,5,6,8,32,4,892,65,,49,56]
// let total = 0
// numsplus.forEach((num)=>console.log(total+=num)
// )

// Har student ka naam uppercase me print karo.

// Ans = let names = ["ali","ahad","shakoor"]
// let modifiedarr = names.forEach((name)=>{
// console.log(name.toUpperCase());

// })

// find()
// [10,20,30,40] me se first number greater than 25 find karo.

// Ans = let number = [10,20,30,40]
// number.find((num)=>console.log(num > 25))

// Users array me "Ali" naam ka user find karo.

// Ans = let users = ["basil","hasan","hasnain",,"ali","shakoor"]
// users.find((user)=>{
//     if (user == "ali"){
//         console.log(user.toUpperCase());
        
//     }
// })

// Ek products array me first expensive product find karo.

// Ans =

// Ek array me first even number find karo.
// Students me first failed student find karo.

// Ans =

// reduce()
// [1,2,3,4] ka sum reduce() se nikalo.

// Ans =

// Prices array ka total calculate karo.

// Ans =

// Numbers array ka maximum value find karo using reduce().

// Ans =

// Ek words array ko single sentence me convert karo.

// Ans =

// Shopping cart ka total bill calculate karo.

// Ans =

// findLastIndex()
// [1,2,3,2,4,2] me last 2 ka index find karo.

// Ans =

// Last even number ka index find karo.

// Ans =

// Ek names array me last "Ali" ka index find karo.

// Ans =

// Ek products array me last expensive product ka index nikalo.

// Ans =

// Array me last negative number ka index find karo.

// Ans =

// Objects
// Object kya hota hai JavaScript me?

// Ans =

// Ek student object banao jisme name aur age ho.

// Ans =

// Object ki property access karne ke 2 methods likho.

// Ans =

// Object me new property add karo.

// Ans =

// Object ki property delete karo.

// Ans =

// Ek car object banao jisme brand aur model ho.

// Ans =

// Object ke andar function ka example do.

// Ans =

// this keyword object me kya karta hai?

// Ans =

// Object keys kaise nikalte hain?

// Ans =

// Object values kaise nikalte hain?

// Ans =

// Nested Objects
// Ek object ke andar object ka example banao.

// Ans =

// User object ke andar address object create karo.

// Ans =

// Nested object ki city access karo.

// Ans =

// Student object me marks object add karo.

// Ans =

// Company object me employee object create karo.

// Ans =

// Array of Objects
// Array of objects kya hota hai?

// Ans =

// Students ka array banao jisme har student ka name aur marks ho.

// Ans =

// Array of objects me se sirf names print karo.

// Ans =

// Passed students filter karo from array of objects.

// Ans =

// map() use karke students names uppercase me convert karo.

// Ans =

// Highest marks wala student find karo.

// Ans =

// Ek products array me total stock calculate karo.

// Ans =
