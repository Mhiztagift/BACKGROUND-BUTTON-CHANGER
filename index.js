function changeColor () {
    const colors = ['#ffa07a', '#6a5acd', '#20b2aa', '#ffa07a', '#2e8b57', '#f08080', '#4682b4' ];
    const randomColor = colors [Math.floor (Math.random () * colors.length)];
document.body.style.backgroundColor = randomColor;
}