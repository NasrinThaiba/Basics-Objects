let data = 42;
let realData = data;
realData = 45;
console.log(data); //42
console.log(realData); //45
//copy by values

let obj = {data:42};
let obj2 = obj;
obj2.data = 45;
console.log(obj); //{data:45}
console.log(obj2); //{data:45}
//copy by reference


let animal = { species: "dog" };
let dog = animal;
animal = { species: "cat" };
console.log(animal); // { species: "cat" }
console.log(dog); // { species: "dog" }



function increaseCounterObject(objectCounter) {
  objectCounter.counter += 1;
}
function increaseCounterPrimitive(primitiveCounter) {
  primitiveCounter += 1;
}
const object = { counter: 0 };
let primitive = 0;

increaseCounterObject(object);
console.log(object.counter);
increaseCounterPrimitive(primitive);
console.log(primitive);
