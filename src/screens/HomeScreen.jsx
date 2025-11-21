// src/screens/HomeScreen.jsx
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import TaskItem from "../components/TaskItem";
import { deleteTask, getTasks } from "../services/taskService";
import { colors } from "../styles/colors";
import { globalStyles } from "../styles/globalStyles";

function HomeScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const loadTasks = async () => {
    try {
      setError(null);
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError("Error al cargar las tareas");
      console.error(err);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadTasks();
  };

  const handleEdit = (taskId) => {
    navigation.navigate("Form", { taskId });
  };

  const handleDelete = (taskId) => {
    Alert.alert(
      "Eliminar Tarea",
      "¿Estás seguro de que quieres eliminar esta tarea? Esta acción no se puede deshacer.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => confirmDelete(taskId),
        },
      ]
    );
  };

  const confirmDelete = async (taskId) => {
    try {
      await deleteTask(taskId);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
      Alert.alert("Éxito", "Tarea eliminada correctamente");
    } catch (err) {
      Alert.alert("Error", "No se pudo eliminar la tarea");
      console.error(err);
    }
  };

  const handleCreateTask = () => {
    navigation.navigate("Form");
  };

  const renderTaskItem = ({ item }) => (
    <TaskItem task={item} onEdit={handleEdit} onDelete={handleDelete} />
  );

  if (isLoading) {
    return (
      <View style={globalStyles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={globalStyles.loadingText}>Cargando tareas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={globalStyles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={globalStyles.errorText}>{error}</Text>
        <TouchableOpacity style={globalStyles.retryButton} onPress={loadTasks}>
          <Text style={globalStyles.retryButtonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      {tasks.length === 0 ? (
        <View style={globalStyles.emptyContainer}>
          <Text style={globalStyles.emptyIcon}>📝</Text>
          <Text style={globalStyles.emptyText}>No hay tareas todavía</Text>
          <Text style={globalStyles.emptySubtext}>
            Toca el botón + para crear tu primera tarea
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={globalStyles.screenTitle}>Mis Tareas</Text>
              <Text style={globalStyles.screenSubtitle}>
                {tasks.length} {tasks.length === 1 ? "tarea" : "tareas"}
              </Text>
            </View>
          }
        />
      )}

      <TouchableOpacity
        style={globalStyles.fab}
        onPress={handleCreateTask}
        activeOpacity={0.8}
      >
        <Text style={globalStyles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  listHeader: {
    marginBottom: 16,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
});

export default HomeScreen;
