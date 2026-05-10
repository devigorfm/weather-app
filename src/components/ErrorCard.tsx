import { View, Text, StyleSheet } from "react-native"
import { colors } from "../styles/theme"

export default function ErrorCard({ message = 'City not found. Please try again.' }: { message?: string }) {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.message}>{message}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        backgroundColor: colors.white,
        borderRadius: 12,
        padding: 24,
        marginHorizontal: 32,
        alignItems: 'center',
    },
    message: {
        fontSize: 15,
        color: colors.textGray,
        textAlign: 'center',
    },
})
