function loadMenu() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const headline = document.createElement('h1');
    headline.textContent = 'Our Menu';

    const menuList = document.createElement('ul');

    const items = [
        'Margherita Pizza - $12',
        'Spaghetti Carbonara - $14',
        'Caesar Salad - $10',
        'Tiramisu - $6'
    ];

    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        menuList.appendChild(li);
    });

    content.appendChild(headline);
    content.appendChild(menuList);
}

export default loadMenu;