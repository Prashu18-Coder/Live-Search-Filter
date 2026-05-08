// Get elements
const searchBox = document.getElementById("searchBox");
const itemList = document.getElementById("itemList");
const items = itemList.getElementsByTagName("li");
const noResults = document.getElementById("noResults");

// Add event listener for typing
searchBox.addEventListener("keyup", function () {

  // Convert input text to lowercase
  const searchText = searchBox.value.toLowerCase();

  let visibleCount = 0;

  // Loop through all list items
  for (let i = 0; i < items.length; i++) {

    const itemText = items[i].textContent.toLowerCase();

    // Check if item matches search text
    if (itemText.includes(searchText)) {
      items[i].style.display = "block";
      visibleCount++;
    } else {
      items[i].style.display = "none";
    }
  }

  // Show "No results found" if no match
  if (visibleCount === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
});