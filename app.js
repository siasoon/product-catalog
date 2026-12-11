
import { products } from "./data.js";
import { showProducts } from "./ui.js";

const search = document.getElementById("search");
const category = document.getElementById("category");
const sort = document.getElementById("sort");

function updateCatalog() {
    let result = products.filter(product =>
        product.name.toLowerCase().includes(search.value.toLowerCase())
    );

    if (category.value !== "Все") {
        result = result.filter(product =>
            product.category === category.value
        );
    }

    if (sort.value === "asc") {
        result.sort((a, b) => a.price - b.price);
    }

    if (sort.value === "desc") {
        result.sort((a, b) => b.price - a.price);
    }

    showProducts(result);
}

search.addEventListener("input", updateCatalog);
category.addEventListener("change", updateCatalog);
sort.addEventListener("change", updateCatalog);

updateCatalog();
