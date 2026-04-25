function toggleMoreInfo() {
    const moreInfo = document.getElementById("more-info");
    const button = document.querySelector(".small-button");

    if (moreInfo.classList.contains("hidden")) {
        moreInfo.classList.remove("hidden");
        button.textContent = "Show Less";
    } else {
        moreInfo.classList.add("hidden");
        button.textContent = "Show More About Me";
    }
}