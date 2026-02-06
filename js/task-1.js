const cl = document.querySelector('#categories');
const clistitems = document.querySelectorAll('li.item');

console.log (`number of categories: ${clistitems.length}`);

clistitems.forEach(item => {
    const t = item.querySelector('h2').textContent;
    const countnnnnn = item.querySelectorAll('li').length;

console.log (`${t}`);
console.log (`${countnnnnn}`);

})

