document.getElementById("searchBtn").addEventListener("click", () => openPlayer());
document.getElementById("searchInput").addEventListener("keyup", (e) => {
  if (e.key === "Enter") openPlayer();
});


function loadPage(page) {
  document.getElementById("content").src = page;
}

function changeLeague(){
  let value = document.getElementById("select").value
  document.getElementById("content").src = value
}