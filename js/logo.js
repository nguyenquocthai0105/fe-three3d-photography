// js/logo.js

export function initLogo() {
    const logoHTML = `
        <div id="logo-wrap">
            <a href="/">
                <img src="assets/images/Logo.png" alt="80RK PHOTO Logo" id="main-logo">
            </a>
        </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', logoHTML);
}