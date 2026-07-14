// js/nav.js

export function initTopNav() {
    const navHTML = `
        <div id="logo-wrap">
            <a href="/">
                <img src="assets/images/Logo.png" alt="80RK PHOTO Logo" id="main-logo">
            </a>
        </div>

        <div id="top-nav-pill">
            <div class="nav-left-stuff">
                <a href="work.html" class="nav-item">W0RK</a>
                <div id="magic-line">
                    <span class="straight-line"></span>
                    <div class="equalizer">
                        <span class="bar"></span>
                        <span class="bar"></span>
                        <span class="bar"></span>
                        <span class="bar"></span>
                        <span class="bar"></span>
                    </div>
                </div>
            </div>
            
            <a href="javascript:void(0)" class="nav-item" id="nav-contact-btn">CONTACT</a>
            
            <div class="nav-right-stuff">
                <a href="https://zalo.me/sodienthoai" target="_blank" class="s-icon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Icon_of_Zalo.svg/2048px-Icon_of_Zalo.svg.png" alt="Zalo">
                </a>
                <a href="https://m.me/tenfacebook" target="_blank" class="s-icon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Facebook_Messenger_logo_2020.svg/2048px-Facebook_Messenger_logo_2020.svg.png" alt="Messenger">
                </a>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', navHTML);

    const pill = document.getElementById('top-nav-pill');
    const contactBtn = document.getElementById('nav-contact-btn');

    // Bấm vào Contact thì trượt qua
    contactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        pill.classList.add('show-social');
    });

    // Lia chuột ra khỏi cái khung thì tự thu lại
    pill.addEventListener('mouseleave', () => {
        pill.classList.remove('show-social');
    });
}