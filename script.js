//FITUR 1: DARK MODE TOGGLE

const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

darkToggleBtn.addEventListener('click', function(){
    //Toggle class dark-mode di body
    body.classList.toggle('dark-mode');

    //cek apakah dark mode sekarang aktif
    const isDarkMode = body.classList.contains('dark-mode');

    //update teks tombol
    if(isDarkMode){
    darkToggleBtn.textContent = 'Light Mode';
    }else{
        darkToggleBtn.textContent = 'Dark Mode';
    }
})