import React from 'react'
import { useContextProducto } from '../Providers/ProviderProducto'
import { Producto } from '../Modelos/Producto'

export default function BotonEditar(item:Producto) {
  const {editarProducto}=useContextProducto()

  function handleEditar() {
    if (item.idProducto) {
      editarProducto(item.idProducto)
    } else {
      alert("El producto no tiene un ID válido")
    }
  }


  return (
    <button className='btn btn-danger' type='button' onClick={handleEditar}>EDITAR Producto</button>
  )
}
