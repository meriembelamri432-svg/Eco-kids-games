const items = document.querySelectorAll('.item');
const bins = document.querySelectorAll('.bin');

items.forEach(item => {
    item.addEventListener('dragstart', dragStart);
});

bins.forEach(bin => {
    bin.addEventListener('dragover', dragOver);
    bin.addEventListener('drop', dropItem);
    bin.addEventListener('dragenter', highlightBin);
    bin.addEventListener('dragleave', removeHighlight);
});

let draggedItem;

function dragStart(e) {
    draggedItem = e.target;
}

function dragOver(e) {
    e.preventDefault();
}

function highlightBin(e) {
    e.target.classList.add('highlight');
}

function removeHighlight(e) {
    e.target.classList.remove('highlight');
}

function dropItem(e) {
    const binType = e.target.id;
    e.target.classList.remove('highlight'); // remove highlight

    if (draggedItem.dataset.bin === binType) {
        e.target.classList.add('correct'); // bin turns green
        draggedItem.remove();
        alert("Bravo! 🎉 Tu as bien trié l'élément!");
    } else {
        alert("Oups! ❌ Essaie encore!");
    }
}