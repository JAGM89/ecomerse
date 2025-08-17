'use client'
import React from 'react'
import { useContextProducto } from '../Providers/ProviderProducto'
import { Producto } from '../Modelos/Producto'

export default function BotonEliminar(item:Producto) {
  const {eliminarProducto}=useContextProducto()

  function handleEliminar() {
    if (item.idProducto) {
      eliminarProducto(item.idProducto)
    } else {
      alert("El producto no tiene un ID válido")
    }
  }


  return (
    <button className='btn btn-danger' type='button' onClick={handleEliminar}>Eliminar Producto</button>
  )
}
