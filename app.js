//grab the elements from the page
const bannerA = document.getElementById('trigger-page-2');
const page1Landing = document.querySelector ('.page-1-landing');
const page2Showroom = document.querySelector ('.page-2-showroom');
//home button
const homeButton = document.querySelector ('.brand-area');

//listen for a click from banner A
bannerA.addEventListener('click', () =>{
    //hide page 1 by adding 'hidden' class
    page1Landing.classList.add('hidden');
    //reveal page 2 by remove 'hidden' class
    page2Showroom.classList.remove('hidden');
})

//listen for a click from the home button
homeButton.addEventListener('click', () =>{
    //hide page 2
    page2Showroom.classList.add('hidden');
    //reveal page 1
    page1Landing.classList.remove('hidden');
})