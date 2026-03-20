import React, {useState, useEffect} from "react";
import {View, Text, TouchableOpacity, ActivityIndicator, SafeAreaViewBase} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'

const CotizacionScreen = ({route, navigation}) => { // ver que pasa si es alreves 
        const {tipoPropiedades, cliente, estrato} = route.params; // desectruturacion
        const [total, setTotal] = useState(0);
        const [cargando, setCargando] = useState(true);
        // Hook  de useState, encima del retorno
        // El Hook useEffect :
        useEffect(() => {
            //calculo de imppuesto
            const calcularImpuesto = () => {
                const impuestoEstrato = estrato * 0.05
                const subTotal = tipoPropiedades.precio;
                const totalCalculado = subTotal + (subTotal*impuestoEstrato);

                setTotal(totalCalculado);
                //dar tiempo de carga, 1.5
                setTimeout( () => {
                    setCargando(false)
                },1500) // el "set cargando es true asi que tiene que cambiar a false"
            }
            calcularImpuesto()
        }, []  ) // array de dependencia, si se colocal algo, es que si ese valor cambia, el useeffect, se vuelve a ejecutar, con eso se asegura de que minimo se ejecuta 1 vez

    return (
        <SafeAreaView>
            <View>
                <Text> Cotizacion de Inmueble</Text>
            </View>
            <View>
                <Text>Cedula del cliente: {cliente.cedula}</Text>
                <Text>Nombre: {cliente.nombre}</Text>
                <Text>{total}</Text>
            </View>

        </SafeAreaView>

    )

}
export default CotizacionScreen