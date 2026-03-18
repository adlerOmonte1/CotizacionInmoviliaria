import React, { useState } from "react";

// FLATLIST PARA EL AREA SEGURA, Despliega como Lista
import {View, Text, FlatList, TouchableOpacity, Button} from 'react-native' 
import { SafeAreaView } from 'react-native-safe-area-context'

//importar la data
import {tiposPropiedades} from '../Data/propiedades'

const HomeScreen = ( {navigation} ) => {
    // AQUI VA SIEEMPRE LOS HOOKS
        const [tipoSeleccionado, setTipoSeleccionado] = useState(null); // aparezca vacio, sin que lo hayan seleccionado

        const renderTipo = ({item}) => {
            const seleccionado = tipoSeleccionado?.id === item.id 
            return (
                <TouchableOpacity
                    onPress={ () => setTipoSeleccionado(item) }
                >
                    <View>
                        <Text>{item.tipo}</Text>
                        <Text>{item.descripcion}</Text>
                    </View>
                </TouchableOpacity>
            )
        }
        const handleContinuar = () => {
            if (!tipoSeleccionado) {
                navigation.navigate('ClienteScreen',{tiposPropiedades: tipoSeleccionado})
            }
        }
    
    return (
        <SafeAreaView className = "flex-1 bg-gray-50" /* al igual q styleSheet pero con tailwind*/  >
            <View className = "flex-1 px-5 py-6">
                <Text>Cotizador Inmobiliario</Text>
                <Text>Selecciona el tipo de Inmueble deseado</Text>
                <FlatList // para listar
                    data = {tiposPropiedades}
                    renderItem={ renderTipo }
                    keyExtractor={ item => item.id}
                    showsVerticalScrollIndicator = {false}

                />
                 */Usar comentarios para lo siguiente*/
                <Button
                    onPress={()=>{handleContinuar}} // si se usa boton es handle
                    disabled = {!tipoSeleccionado} // negar una funcion
                    title='continuar'
                    className = {`py-4 rounded-xl mb-4 ${tipoSeleccionado ? 'bg-emerald-600' : 'bg-gray-200'} `} // boton activo (color)
                />
            </View>

        </SafeAreaView>


    )
}
export default HomeScreen;