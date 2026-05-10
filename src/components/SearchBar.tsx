import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native"
import { useState } from "react"
import { useCity } from "../context/CityContext"
import { colors } from "../styles/theme"

export default function SearchBar() {
    const [input, setInput] = useState('')
    const { setCity } = useCity()

    function handleSearch() {
        if (input.trim() === '') return
        setCity(input.trim())
        setInput('')
    }

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                value={input}
                onChangeText={setInput}
                onSubmitEditing={handleSearch}
                placeholder="Enter City Name"
                placeholderTextColor={colors.textGrayLight}
                returnKeyType="search"
            />
            <TouchableOpacity style={styles.button} onPress={handleSearch}>
                <Text style={styles.buttonText}>Search</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 10,
        gap: 8,
    },
    input: {
        flex: 1,
        backgroundColor: colors.white,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 15,
        color: colors.textGray,
    },
    button: {
        backgroundColor: colors.primary,
        borderRadius: 8,
        paddingHorizontal: 16,
        justifyContent: 'center',
    },
    buttonText: {
        color: colors.white,
        fontWeight: 'bold',
        fontSize: 14,
    }
})