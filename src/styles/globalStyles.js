import { StyleSheet } from "react-native";
import { colors } from "./colors";

export const globalStyles = StyleSheet.create({
    //contenedores
    container: {
        flex: 1,
        backgroundColor: colors.background.main,
    },
    contentContainer: {
        padding: 16,
    },

    //titulo
    screenTitle: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.text.primary,
        marginBottom: 8,
    },
    screenSubtitle: {
        fontSize: 16,
        color: colors.text.muted,
        marginBottom: 20,
    },

    //boton flotante
    fab: {
        position: "absolute",
        bottom: 24,
        right: 24,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.primary,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 8,
    },
    fabText: {
        fontSize: 28,
        color: "#ffffff",
        fontWeight: "bold",
    },

    //estados vacios
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 40,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: "600",
        color: colors.text.secondary,
        textAlign: "center",
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: colors.text.light,
        textAlign: "center",
    },




    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: colors.text.muted,
    },



    //errores
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 40,
    },
    errorText: {
        fontSize: 16,
        color: colors.danger,
        textAlign: "center",
        marginBottom: 16,
    },
    retryButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    retryButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
});