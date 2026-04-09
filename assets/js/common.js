// Load Header
fetch("common/header/header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;

        // Reinitialize Bootstrap components inside loaded header
        var dropdownTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="dropdown"]'));
        dropdownTriggerList.map(function (dropdownTriggerEl) {
            return new bootstrap.Dropdown(dropdownTriggerEl);
        });

        var collapseTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="collapse"]'));
        collapseTriggerList.map(function (collapseTriggerEl) {
            return new bootstrap.Collapse(collapseTriggerEl, { toggle: false });
        });
    })
    .catch(error => console.error("Error loading header:", error));


// Load Footer
fetch("common/footer/footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    })
    .catch(error => console.error("Error loading footer:", error));
    $('.header-carousel').owlCarousel({
    items: 1,
    loop: true,
    nav: false,
    dots: true,
    autoplay: true,
    smartSpeed: 1000,

    touchDrag: true,   // MUST be true
    mouseDrag: true,   // Desktop drag
    pullDrag: true,    // Smooth drag
    freeDrag: false
});

