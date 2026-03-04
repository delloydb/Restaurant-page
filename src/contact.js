function loadContact() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const headline = document.createElement('h1');
    headline.textContent = 'Contact Us';

    const phone = document.createElement('p');
    phone.textContent = '📞 (123) 456-7890';

    const email = document.createElement('p');
    email.textContent = '✉️ info@restaurant.com';

    const address = document.createElement('p');
    address.textContent = '📍 123 Main Street, Foodie City';

    content.appendChild(headline);
    content.appendChild(phone);
    content.appendChild(email);
    content.appendChild(address);
}

export default loadContact;