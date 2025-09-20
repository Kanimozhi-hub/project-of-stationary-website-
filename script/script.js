 // Optional: Toggle dropdown on click (for mobile)
 document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", function(e) {
    let megaMenu = this.nextElementSibling;
    if (megaMenu && megaMenu.classList.contains("mega-menu")) {
      e.preventDefault();
      megaMenu.style.display = megaMenu.style.display === "block" ? "none" : "block";
    }
  });
});

function myFunction() {
  document.getElementById("myFeature").classList.toggle("show");
}

// Close the dropdown if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.featurebtn')) {
    var dropdowns = document.getElementsByClassName("feature-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}




function myFunction() {
  document.getElementById("myPink").classList.toggle("show");
}

// Close the dropdown if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.pinkbtn')) {
    var dropdowns = document.getElementsByClassName("pink-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}
const openPopup = document.getElementById("openPopup");
    const closePopup = document.getElementById("closePopup");
    const popupOverlay = document.getElementById("popupOverlay");

    // Show popup
    openPopup.addEventListener("click", () => {
      popupOverlay.style.display = "flex";
    });

    // Close popup (button)
    closePopup.addEventListener("click", () => {
      popupOverlay.style.display = "none";
    });

    // Close popup (click outside popup box)
    popupOverlay.addEventListener("click", (e) => {
      if (e.target === popupOverlay) {
        popupOverlay.style.display = "none";
      }
    });

    function myFunction() {
      var x = document.getElementById("myDIV");
      if (x.style.display === "block") {
        x.style.display = "none";
      } else {
        x.style.display = "block";
      }
    }

    function myAction() {
      var x = document.getElementById("myCard");
      if (x.style.display === "block") {
        x.style.display = "none";
      } else {
        x.style.display = "block";
      }
    }