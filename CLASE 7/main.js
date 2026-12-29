const productos = [
  { nombre: "shampoo",  precio: 800, cantidad: 5 },
  { nombre: "crema", precio: 50,  cantidad: 4 },
  { nombre: "jabon", precio: 300, cantidad: 3 },
];
const contenedorlista = document.querySelector ("#lista-productos");
const formulario = document.querySelector("#form-producto");
const mensaje = document.querySelector("#mensaje");

function mostrarmensaje(texto, color) {
  mensaje.textcontent = texto;
  mensaje.style.color = color;
  setTimeout(()=>{
    mensaje.textcontent ="";
    }, 2500);
}

function renderizarProductos () {
contenedorlista.innerHTML ="";


  productos.forEach((producto, index) =>{
    const item = document.createElement("li");
    item.textcontent =  `${producto.nombre} - Precio: $${producto.precio} (Stock: ${producto.cantidad})`;
    
    const infoProducto = document.createElement("span");
    infoProducto.textContent = `${producto.nombre} - $${producto.precio} (Stock: ${producto.cantidad})`;
    
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent ="Eliminar";
    btnEliminar.addEventListener("click", ()=> {
      console.log ("Producto eliminado", producto);
      productos.splice(index, 1);
      console.log ("Lista de productos actual");
      console.table(productos);
      renderizarProductos();
      mostrarmensaje(`Producto "${producto.nombre}" eliminado`, "#dc2626")
    });
    item.appendChild(infoProducto);
    item.appendChild(btnEliminar);
    contenedorlista.appendChild(item);
  });
}

formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre =document.querySelector("#input-nombre").value.trim();
  const precio =Number(document.querySelector("#input-precio").value);
  const cantidad = Number(document.querySelector("#input-cantidad").value);

  const nuevoProducto = {nombre, precio, cantidad};
  productos.push({nombre, precio, cantidad});  

  console.log("Producto agregado", nuevoProducto)
  console.table(productos);

  renderizarProductos();
  mostrarmensaje((`Producto "${nombre}" agregado`, "#16a34a"))
  formulario.reset();
});

console.log ("Inventario Inicial");
console.table (productos);
renderizarProductos();