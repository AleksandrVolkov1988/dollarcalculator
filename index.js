document.querySelector('#rasschetat').addEventListener('click', function() {

    let result = (
        (Number(document.querySelector('#input1').value) || 0) * 100 +
        (Number(document.querySelector('#input2').value) || 0) * 50 +
        (Number(document.querySelector('#input3').value) || 0) * 20 +
        (Number(document.querySelector('#input4').value) || 0) * 10
    ) * (Number(document.querySelector('#input5').value) || 0) / 100;

    document.querySelector('#result').textContent = result.toLocaleString('ru-RU');

});
