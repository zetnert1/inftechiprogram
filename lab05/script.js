function addToCart() {
        const liveRegion = document.getElementById('live-region');
        liveRegion.textContent = 'Товар добавлен в корзину';

        setTimeout(() => {
        liveRegion.textContent = '';
        }, 3000);
}