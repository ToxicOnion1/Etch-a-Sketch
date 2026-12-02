function createGrid(amount){
    const container = document.getElementById('container');
    const fragment = document.createDocumentFragment();

    const boxWidth = container.clientWidth / amount;
    const boxHeight = container.clientHeight / amount;

    for (let i = 1; i <= amount * amount; i++) {
        const newDiv = document.createElement('div');
        newDiv.className = 'box';
        newDiv.style.width = `${boxWidth}px`;
        newDiv.style.height = `${boxHeight}px`;
        fragment.appendChild(newDiv);

        color(newDiv);
    }

    container.appendChild(fragment);
}

function color(grid) {
    grid.addEventListener("mouseover", (event) => {
        event.currentTarget.style.backgroundColor = "lightblue";
    })
}

const gridBtn = document.querySelector("button");
gridBtn.addEventListener("click", (event) => {
    let amount = prompt("Enter new grid")
    if (amount > 100) {
        return;
    }
    else {
        const div = document.getElementById("container");
        div.replaceChildren();
        createGrid(amount);
    }
})


createGrid(16);







