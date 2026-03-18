import React, {useState} from "react";
import {View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, ScrollView,Alert,Platform, StyleSheet} from 'react-native'
// como es IOS o linux se usa el Platfomr
import { SafeAreaView } from 'react-native-safe-area-context'


const ClienteScreen = ({navigation,route}) => {
        const {tipoPropiedades} = route.params

        const [nombre, setNombre] = useState('')
        const [cedula, setCedula] = useState('')
        const [telefono, setTelefono] = useState('')
        const [email, setEmail] = useState('')

        // funcion de validacion , si alguno de esos esta vacio (2 son requeridos)
        const validarFormulario = () => {
            if(!nombre.trim() && !cedula.trim()){
                Alert.alert('Campos requeridos','Por favor completar los campos de cedula o nombre');
                return ;
            }
            navigation.navigate('CotizacionScreen',{
                // esto es lo que se manda a Cotizacion (porque esta bien la validacion)
                // se enviar 2 objetos Tipo Propiedades
                tipoPropiedades, 
                cliente: {
                    nombre : nombre.trim(),// se usa lo que haya en el value
                    cedula : cedula.trim(),
                    telefono : telefono.trim(),
                    email: email.trim()
                }
            })
        }

    return (
        <SafeAreaView>
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding':'height'}
                className = 'Flex-1'> 
                <ScrollView>
                    <Text>Datos del Cliente</Text>
                    <Text>Cotizando la Propiedad {tipoPropiedades.tipo}</Text>

                    <Text>Nombre completo</Text>
                    <TextInput
                        placeholder="Ej: Adler Omonte"
                        placeholderTextColor="#9CA3AF"
                        value={nombre}
                        onChangeText={setNombre}
                    />

                    <Text>Cedula</Text>
                    <TextInput
                        placeholder="Ej: 123456789"
                        placeholderTextColor="#9CA3AF"
                        value={cedula}
                        onChangeText={setCedula}
                    />

                    <Text>Telefono</Text>
                    <TextInput
                        placeholder="Ej: 943 945 423"
                        placeholderTextColor="#9CA3AF"
                        value={telefono}
                        onChangeText={setTelefono}
                    />

                    <Text>Email</Text>
                    <TextInput
                        placeholder="Ej: adler@gmail.com"
                        placeholderTextColor="#9CA3AF"
                        value={email}
                        onChangeText={setEmail}
                    />
                    <TouchableOpacity
                        onPress={validarFormulario()} 
                    > 
                    {/* COMENTARIO */}
                        <Text>Cotizar</Text> 

                    </TouchableOpacity>

                </ScrollView>

            </KeyboardAvoidingView>


        </SafeAreaView>

    )
}

export default ClienteScreen