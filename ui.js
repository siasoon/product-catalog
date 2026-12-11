
export function showProducts(products) {
    const catalog = document.getElementById("catalog");
    catalog.replaceChildren();

    if (products.length === 0) {
        catalog.textContent = "Товары не найдены";
        return;
    }

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = "Категория: " + product.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = product.price + " ₽";

        card.append(name, category, price);
        catalog.append(card);
    });
}
