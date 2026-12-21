const recipes = ['番茄炒蛋', '可乐鸡翅'];

function render() {
  document.getElementById('recipes').innerHTML = recipes
    .map((r) => '<li>' + r + '</li>')
    .join('');
}

render();
