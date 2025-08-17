'use client'
import React, { useContext, useState } from 'react'
import {  PlantillaNode } from '../Modelos/PlantilaNode'
import { Producto } from '../Modelos/Producto'
import {contexProducto} from '../Context/ContextoProducto'

//children
//implementacion
//exportar

export default function ProviderProducto({children}:PlantillaNode) {

  const [producto,setProducto]=useState<Producto[]>([]);
  const [carritoProducto,setCarritoProducto]=useState<Producto[]>([]);

  function agregarCarrito(item:Producto){

    setCarritoProducto([...carritoProducto,item])
  }

  async function guardarProducto(producto:Producto){
     const respuesta = await fetch("http://localhost:5000/producto",{
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body: JSON.stringify(producto)
     });

     const data= await respuesta.json();

     alert("Producto agregado correctamente")

  }

    // ✅ Nueva función para eliminar productos
// function eliminarProducto(id: number) {
   // setProducto(producto.filter((item) => item.idProducto !== id));
  //}
  

  async function eliminarProducto(id: number) {
  try {
    const respuesta = await fetch(`http://localhost:5000/producto/${id}`, {
      method: 'DELETE',
    });

    if (!respuesta.ok) {
      throw new Error('Error al eliminar el producto');
    }

    // Actualizar el estado local para reflejarlo en la UI
    setProducto(producto.filter((item) => item.idProducto !== id));
    alert('Producto eliminado correctamente');
  } catch (error) {
    console.error(error);
    alert('Ocurrió un error al eliminar el producto');
  }
}


async function editarProducto(producto: Producto) {
  try {
    const respuesta = await fetch(`http://localhost:5000/producto/${producto.idProducto}`, {
      method: 'PATCH', // o 'PATCH' si solo quieres actualizar algunos campos
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(producto)
    });

    if (!respuesta.ok) {
      throw new Error('Error al actualizar el producto');
    }

    // Actualizar el estado local
    setProducto(producto.map((p) =>
      p.idProducto === producto.idProducto ? producto : p
    ));

    alert('Producto actualizado correctamente');
  } catch (error) {
    console.error(error);
    alert('Ocurrió un error al actualizar el producto');
  }
}


  return (
    <contexProducto.Provider value={{producto,setProducto,carritoProducto,agregarCarrito,guardarProducto,eliminarProducto,editarProducto}}>
        {children}
    </contexProducto.Provider>
  )
}

export function useContextProducto(){
    return useContext(contexProducto)
}
