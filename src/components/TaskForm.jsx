import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

function TaskForm({ initialData, onSubmit, onCancel, isLoading }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [titleError, setTitleError] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || "");
      setDescription(initialData.description || "");
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (title.trim() === "") {
      setTitleError("El título es obligatorio");
      return;
    }
    if (title.trim().length < 3) {
      setTitleError("El título debe tener al menos 3 caracteres");
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
    });
  };

  const cambiarTitulo = (text) => {
    setTitle(text);
    if (titleError) setTitleError("");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          <View style={styles.formField}>
            <Text style={styles.label}>
              Título <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, titleError && styles.inputError]}
              value={title}
              onChangeText={cambiarTitulo}
              placeholder="Ej: Completar informe de ventas"
              maxLength={100}
              editable={!isLoading}
              placeholderTextColor="#a0aec0"
            />
            {titleError && (
              <Text style={styles.errorMessage}>{titleError}</Text>
            )}
            <Text style={styles.fieldHelp}>
              Mínimo 3 caracteres, máximo 100
            </Text>
          </View>

          <View style={styles.formField}>
            <Text style={styles.label}>
              Descripción <Text style={styles.optional}>(opcional)</Text>
            </Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="Describe la tarea en detalle..."
              maxLength={500}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              editable={!isLoading}
              placeholderTextColor="#a0aec0"
            />
            <Text style={styles.fieldHelp}>
              Máximo 500 caracteres ({description.length}/500)
            </Text>
          </View>

          <View style={styles.formButtons}>
            <TouchableOpacity
              onPress={onCancel}
              style={[styles.button, styles.btnSecondary]}
              disabled={isLoading}
            >
              <Text style={styles.btnSecondaryText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSubmit}
              style={[
                styles.button,
                styles.btnPrimary,
                isLoading && styles.btnDisabled,
              ]}
              disabled={isLoading}
            >
              {isLoading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator color="#ffffff" size="small" />
                  <Text style={styles.btnPrimaryText}>Guardando...</Text>
                </View>
              ) : (
                <Text style={styles.btnPrimaryText}>
                  {initialData ? "Actualizar Tarea" : "Crear Tarea"}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  formContainer: {
    padding: 16,
  },
  formField: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2d3748",
    marginBottom: 8,
  },
  required: {
    color: "#e53e3e",
  },
  optional: {
    color: "#718096",
    fontSize: 14,
    fontWeight: "400",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e0",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#ffffff",
    color: "#2d3748",
  },
  inputError: {
    borderColor: "#e53e3e",
  },
  textArea: {
    minHeight: 120,
    paddingTop: 12,
  },
  errorMessage: {
    color: "#e53e3e",
    fontSize: 13,
    marginTop: 4,
  },
  fieldHelp: {
    fontSize: 12,
    color: "#718096",
    marginTop: 4,
  },
  formButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  btnSecondary: {
    backgroundColor: "#e2e8f0",
    borderWidth: 1,
    borderColor: "#cbd5e0",
  },
  btnSecondaryText: {
    color: "#4a5568",
    fontSize: 16,
    fontWeight: "600",
  },
  btnPrimary: {
    backgroundColor: "#4299e1",
  },
  btnPrimaryText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  btnDisabled: {
    backgroundColor: "#90cdf4",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});

export default TaskForm;
