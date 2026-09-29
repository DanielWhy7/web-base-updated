// async-скрипт исполняется сразу после загрузки, не дожидаясь разбора страницы,
// поэтому текст добавляем только когда документ полностью готов.
function onDocumentLoad() {
    if (document.readyState === 'complete') {
        document.body.append('async');
        document.removeEventListener('readystatechange', onDocumentLoad);
    }
}

if (document.readyState !== 'complete') {
    document.addEventListener('readystatechange', onDocumentLoad);
} else {
    onDocumentLoad();
}
