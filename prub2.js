//Selecciona un elemento por su id. Retorna solo un elemento.
let mainTitle = document.getElementById('main-title');
console.log(mainTitle);
//Selecciona todos los elementos que tienen la clase especificada. 
// Devuelve una colección (HTMLCollection) de elementos.
let riwiClasses = document.getElementsByClassName('riwi-class');
console.log(riwiClasses);
//Selecciona todos los elementos que tienen una etiqueta HTML 
// específica. Retorna una colección de elementos.
let myTag = document.getElementsByTagName('my-tag');

console.log(myTag[0]);

//Selecciona el primer elemento que coincida con un selector CSS.
//  Devuelve solo un elemento.
let elementClass = document.querySelector('.clase');
let elementId = document.querySelector('#id')
let elementTag = document.querySelector('tag-name')
//document.querySelectorAll({selector})
//Selecciona todos los elementos que coinciden con un selector CSS. Retorna una NodeList (similar a un array).


