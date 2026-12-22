const recipes = ['番茄炒蛋', '可乐鸡翅'];

function render() {
  document.getElementById('recipes').innerHTML = recipes
    .map((r) => '<li>' + r + '</li>')
    .join('');
}

render();

document.getElementById('login').addEventListener('click', () => alert('登录功能开发中'));

function favorite(name) {
  return recipes.includes(name);
}
