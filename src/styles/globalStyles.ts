import { StyleSheet } from "react-native"
import { colors } from "./theme"

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },
    card: {
        backgroundColor: colors.white,
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 16,
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.textDark,
        marginBottom: 8,
    },
    detail: {
        fontSize: 15,
        color: colors.textGray,
        marginBottom: 6,
    },
    error: {
        color: colors.error,
        fontSize: 16,
        textAlign: 'center',
    },
})