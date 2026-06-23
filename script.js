function showTab(tabId) {

    const tabs = document.querySelectorAll(".tab-content");
    const buttons = document.querySelectorAll(".tab-btn");

    tabs.forEach(tab => {
        tab.classList.remove("active-content");
    });

    buttons.forEach(button => {
        button.classList.remove("active");
    });

    document.getElementById(tabId)
        .classList.add("active-content");

    event.target.classList.add("active");
}