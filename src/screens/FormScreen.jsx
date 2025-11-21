// src/screens/FormScreen.jsx
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";
import TaskForm from "../components/TaskForm";
import { createTask, getTaskById, updateTask } from "../services/taskService";
import { colors } from "../styles/colors";
import { globalStyles } from "../styles/globalStyles";

function FormScreen({ navigation, route }) {
  const taskId = route.params?.taskId;
  const isEditing = !!taskId;

  const [initialData, setInitialData] = useState(null);
  const [isLoadingTask, setIsLoadingTask] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      loadTaskData();
    }
  }, [taskId]);

  const loadTaskData = async () => {
    try {
      setIsLoadingTask(true);
      setLoadError(null);
      const task = await getTaskById(taskId);
      setInitialData({
        title: task.title,
        description: task.description,
      });
    } catch (err) {
      setLoadError("No se pudo cargar la tarea");
      console.error(err);
    } finally {
      setIsLoadingTask(false);
    }
  };

  const handleSubmit = async (taskData) => {
    try {
      setIsSubmitting(true);

      if (isEditing) {
        await updateTask(taskId, taskData);
        Alert.alert("Éxito", "Tarea actualizada correctamente", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      } else {
        await createTask(taskData);
        Alert.alert("Éxito", "Tarea creada correctamente", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      }
    } catch (err) {
      Alert.alert(
        "Error",
        isEditing
          ? "No se pudo actualizar la tarea"
          : "No se pudo crear la tarea"
      );
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    Alert.alert("¿Cancelar?", "Los cambios no guardados se perderán", [
      { text: "Continuar editando", style: "cancel" },
      {
        text: "Descartar",
        style: "destructive",
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  if (isEditing && isLoadingTask) {
    return (
      <View style={globalStyles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={globalStyles.loadingText}>Cargando tarea...</Text>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={globalStyles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={globalStyles.errorText}>{loadError}</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <TaskForm
        initialData={initialData}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isSubmitting}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
});

export default FormScreen;
