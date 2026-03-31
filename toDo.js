let btn = document.querySelector('button');
let ul = document.querySelector('ul');
let inp = document.querySelector('input');
btn.addEventListener('click', function () {
  let li = document.createElement('li');
  let btns = document.createElement('button');
  li.innerText = inp.value;
  btns.classList.add('del');
  btns.innerText = 'delete';
  ul.appendChild(li);
  li.appendChild(btns);
  inp.value = '';
});
ul.addEventListener('click', function (e) {
  if (e.target.nodeName == 'BUTTON') {
    let val = e.target.parentElement;
    val.remove();
  }
});
