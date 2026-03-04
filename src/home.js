function loadHome() {
    const content = document.getElementById('content');
    // Clear any existing content
    content.innerHTML = '';

    // Create elements
    const headline = document.createElement('h1');
    headline.textContent = 'Welcome to Our Restaurant';

    const image = document.createElement('img');
    image.src = 'https://via.placeholder.com/600x300';
    image.alt = 'Restaurant interior';

    const description = document.createElement('p');
    description.textContent = 'We serve delicious food made with love. Come enjoy a cozy atmosphere!';

    // Append to content
    content.appendChild(headline);
    content.appendChild(image);
    content.appendChild(description);
}

export default loadHome;