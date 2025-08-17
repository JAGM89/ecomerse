'use client'
import React from 'react'
import { useContextProducto } from '../Providers/ProviderProducto'
import CardComponent from './CardComponent'
import BotonAgrear from './BotonAgrear'
import BotonEliminar from './BotonEliminar'
import BotonEditar from './BotonEditar'

export default function ListaProducto() {

    const { producto } = useContextProducto()
    return (
        <div className='row'>

            {
                producto.map((item) => (
                    <div className='col-md-4'>
                    <CardComponent {...item} key={item.idProducto}></CardComponent>
                    <BotonAgrear {...item}></BotonAgrear> 
                     <BotonEliminar {...item}></BotonEliminar> {/* 👈 aquí se agrega */}
                     <BotonEditar{...item}></BotonEditar>
                    </div>
                    
                ))
            }

        </div>
    )
}
