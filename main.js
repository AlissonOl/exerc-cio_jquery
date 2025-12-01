$(document).ready(function(){

    $('form').on('submit', function(e){
    e.preventDefault();

    const novaTarefa = $('#nome-da-tarefa').val();
    const inserirItem = $('ul');
    $(`${novaTarefa}`).appendTo(inserirItem);
    $(`
        <li>
            <span class="tarefa"> ${novaTarefa} </span>
            <button class="concluida">Concluida</button>
        </li>`).appendTo(inserirItem);
    $(inserirItem).appendTo('ul');
    $('#nome-da-tarefa').val('');
})

$('ul').on('click', '.concluida', function() {
    $('button').siblings('.tarefa').css('text-decoration', 'line-through');
})

})