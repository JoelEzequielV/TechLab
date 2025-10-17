const [, , method, resource, ...args] = process.argv;
const BASE_URL = "https://fakestoreapi.com";

async function main() {
  try {
    if (!method || !resource) {
      console.log("Uso: npm run start <METHOD> <RESOURCE>");
      return;
    }

    if (method === "GET" && resource === "products") {
      const res = await fetch(`${BASE_URL}/products`);
      const data = await res.json();
      console.table(data.map(p => ({
        id: p.id,
        title: p.title,
        price: `$${p.price}`,
        category: p.category
      })));
    } 
    else if (method === "GET" && resource.startsWith("products/")) {
      const id = resource.split("/")[1];
      const res = await fetch(`${BASE_URL}/products/${id}`);
      const data = await res.json();
      console.log(data);
    } 
    else if (method === "POST" && resource === "products") {
      const [title, price, category] = args;
      if (!title || !price || !category) {
        console.log("Uso: npm run start POST products <title> <price> <category>");
        return;
      }

      const newProduct = { title, price: parseFloat(price), category };
      const res = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });
      const data = await res.json();
      console.log("Producto creado:", data);
    } 
    else if (method === "DELETE" && resource.startsWith("products/")) {
      const id = resource.split("/")[1];
      const res = await fetch(`${BASE_URL}/products/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      console.log("Producto eliminado:", data);
    } 
    else {
      console.log("Comando no reconocido.");
    }
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();
