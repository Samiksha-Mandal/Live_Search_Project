const searchBox = document.getElementById("searchBox");
const items = document.querySelectorAll("#itemList li");
const noResult = document.getElementById("noResult");

searchBox.addEventListener("keyup", function() {
    let value = searchBox.value.toLowerCase();
    let visibleCount = 0;

    items.forEach(function(item) {
        let text = item.textContent.toLowerCase();

        if (text.includes(value)) {
            item.classList.remove("hidden");
            visibleCount++;
        } else {
            item.classList.add("hidden");
        }
    });

    if (visibleCount === 0) {
        noResult.style.display = "block";
    } else {
        noResult.style.display = "none";
    }
});