// const user = require("../models/user");

document.addEventListener('DOMContentLoaded', function () {
// --------------- Image Slider ----------------

const imgs = document.querySelectorAll(".slider img, .product-slide");
const dots = document.querySelectorAll(".dot, .gallery-dot");

let currentImg = 0;

// Display selected image
function changeSlide(n) {

    if (imgs.length === 0) return;

    if (n < 0 || n >= imgs.length) return;

    // Remove active class from all images
    imgs.forEach(img => img.classList.remove("active"));

    // Remove active class from all dots
    dots.forEach(dot => dot.classList.remove("active"));

    // Activate selected image
    imgs[n].classList.add("active");

    // Activate corresponding dot if available
    if (dots[n]) {
        dots[n].classList.add("active");
    }

    currentImg = n;
}

// Initialize first image
if (imgs.length > 0) {

    changeSlide(0);

    // Automatic slider
    if (imgs.length > 1) {

        setInterval(function () {

            currentImg = (currentImg + 1) % imgs.length;

            changeSlide(currentImg);

        }, 3000);
    }

    // Navigation dots
    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {

            changeSlide(index);

        });

    });
}

    // --------------- not more than 3 images ----------------
    // function Toggle() {
    //     var showpassword = document.getElementById("tog");
    //     if (showpassword.type === "password") {
    //         showpassword.type = "text";
    //     } else {
    //         showpassword.type = "password";
    //     }
    // }


    // --------------- Navbar Toggle ----------------
    var show = true;
    var parallelBar = document.getElementsByClassName("fa-solid fa-bars")[0];
    var navbar_space = document.getElementsByClassName("nav1")[0];
    var collapse = document.getElementsByClassName("para");
    var info = collapse[0];
    info.classList.add("hideContent");
    navbar_space.style.height = '35px';
    show = false;

    parallelBar.addEventListener("click", function() {
        if (show) {
            info.classList.add("hideContent");
            navbar_space.style.height = '35px';
            show = false;
        } else {
            navbar_space.style.height = "200px";
            show = true;
            info.classList.remove("hideContent");
        }
    });


    // --------------- Followers List Toggle ----------------
    // document.getElementById('listfollowers')?.addEventListener('click', function() {
    //     const followersList = document.getElementById('followersList');

    //     // Toggle the visibility of the followers list
    //     if (followersList.style.display === 'none') {
    //         followersList.style.display = 'block'; // Show followers
    //     } else {
    //         followersList.style.display = 'none'; // Hide followers
    //     }
    // });

    // --------------- Following List Toggle ----------------
//     document.getElementById('listfollowing')?.addEventListener('click', function() {
//         const followingList = document.getElementById('followingList');

//         // Toggle the visibility of the following list
//         if (followingList.style.display === 'none') {
//             followingList.style.display = 'block'; // Show following
//         } else {
//             followingList.style.display = 'none'; // Hide following
//         }
//     });

});


