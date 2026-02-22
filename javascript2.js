function showInfo() {

const name =prompt("what's your name");
const age  =prompt("what's your age");
const city =prompt("what's your city");
const hobby =prompt(" what's your hobby");

const person ={
    name:name,
    age:age,
    city:city,
    hobby:hobby
};
console.log("===personal information===");
console.log('name:  ${person.name}'); 
console.log('age:  ${person.age}');
console.log('hobby: ${person.hobby}');
console.log('city: ${person.city}');

document.write('<h2>personal information</h2>');
document.write(`<h2>hello welcome:  ${person.name} <br>`);
document.write(`<h2>your age is:   ${person.age} <br>`);
document.write(`your hobby is: ${person.hobby} <br>`);
document.write(`and these place is where you live : ${person.city} <br>`);}
