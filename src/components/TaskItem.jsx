import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

function TaskItem({ task, onEdit, onDelete }) {
  const formatDate = (timestamp) => {
    if (!timestamp) return "Fecha no disponible";

    const date = timestamp.toDate();
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const fueActualizada =
    task.updatedAt &&
    task.createdAt &&
    task.createdAt.seconds !== task.updatedAt.seconds;

  return (
    <View style={styles.taskItem}>
      <View style={styles.taskItemContent}>
        <Text style={styles.taskItemTitle}>{task.title}</Text>

        {task.description && (
          <Text style={styles.taskItemDescription}>{task.description}</Text>
        )}

        <View style={styles.taskItemMeta}>
          <Text style={styles.taskItemStudent}>
            👤 Estudiante: {task.studentId}
          </Text>
          <Text style={styles.taskItemDate}>
            📅 Creado: {formatDate(task.createdAt)}
          </Text>
        </View>

        {fueActualizada && (
          <View style={styles.taskItemUpdated}>
            <Text style={styles.taskItemUpdatedText}>
              🔄 Actualizado: {formatDate(task.updatedAt)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.taskItemActions}>
        <TouchableOpacity
          onPress={() => onEdit(task.id)}
          style={[styles.button, styles.btnEdit]}
        >
          <Text style={styles.btnEditText}>✏️ Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onDelete(task.id)}
          style={[styles.button, styles.btnDelete]}
        >
          <Text style={styles.btnDeleteText}>🗑️ Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  taskItem: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  taskItemContent: {
    marginBottom: 12,
  },
  taskItemTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: 8,
  },
  taskItemDescription: {
    fontSize: 14,
    color: "#4a5568",
    lineHeight: 20,
    marginBottom: 12,
  },
  taskItemMeta: {
    marginTop: 8,
    gap: 6,
  },
  taskItemStudent: {
    fontSize: 13,
    color: "#718096",
    marginBottom: 4,
  },
  taskItemDate: {
    fontSize: 12,
    color: "#a0aec0",
  },
  taskItemUpdated: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
  },
  taskItemUpdatedText: {
    fontSize: 12,
    color: "#805ad5",
    fontStyle: "italic",
  },
  taskItemActions: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  btnEdit: {
    backgroundColor: "#4299e1",
  },
  btnEditText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  btnDelete: {
    backgroundColor: "#f56565",
  },
  btnDeleteText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default TaskItem;
