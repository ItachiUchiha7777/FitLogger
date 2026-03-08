import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
} from "react-native";
import {
  Text,
  Button,
  Card,
  Chip,
  IconButton,
  Divider,
  Portal,
  Dialog,
} from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function LogWorkoutScreen({ navigation }) {
  const [workoutName, setWorkoutName] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [exercises, setExercises] = useState([]);
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [newExercise, setNewExercise] = useState({
    name: "",
    sets: "",
    reps: "",
    weight: "",
  });

  const workoutTypes = [
    { id: 1, name: "Chest & Triceps", icon: "arm-flex", color: "#FF6B6B" },
    { id: 2, name: "Back & Biceps", icon: "weight-lifter", color: "#4ECDC4" },
    { id: 3, name: "Leg Day", icon: "run", color: "#FFD166" },
    { id: 4, name: "Shoulders", icon: "arm-flex-outline", color: "#95E1D3" },
    { id: 5, name: "Full Body", icon: "body", color: "#6C63FF" },
    { id: 6, name: "Cardio", icon: "heart-pulse", color: "#FF8E53" },
    { id: 7, name: "Yoga", icon: "yoga", color: "#4CAF50" },
    { id: 8, name: "HIIT", icon: "lightning-bolt", color: "#9C27B0" },
  ];

  const suggestedExercises = [
    { id: 1, name: "Bench Press", category: "Chest", icon: "weight-lifter" },
    { id: 2, name: "Squats", category: "Legs", icon: "run" },
    { id: 3, name: "Deadlifts", category: "Back", icon: "weight-lifter" },
    { id: 4, name: "Pull-ups", category: "Back", icon: "arm-flex" },
    {
      id: 5,
      name: "Shoulder Press",
      category: "Shoulders",
      icon: "arm-flex-outline",
    },
    { id: 6, name: "Bicep Curls", category: "Arms", icon: "arm-flex" },
    { id: 7, name: "Tricep Extensions", category: "Arms", icon: "arm-flex" },
    { id: 8, name: "Lunges", category: "Legs", icon: "run" },
    { id: 9, name: "Push-ups", category: "Chest", icon: "arm-flex" },
    { id: 10, name: "Plank", category: "Core", icon: "yoga" },
  ];

  const handleAddExercise = () => {
    if (newExercise.name && newExercise.sets) {
      setExercises([
        ...exercises,
        { ...newExercise, id: Date.now().toString() },
      ]);
      setNewExercise({ name: "", sets: "", reps: "", weight: "" });
      setShowExerciseModal(false);
    }
  };

  const handleRemoveExercise = (id) => {
    setExercises(exercises.filter((ex) => ex.id !== id));
  };

  const handleQuickAddExercise = (exerciseName) => {
    setNewExercise({
      ...newExercise,
      name: exerciseName,
    });
    setShowExerciseModal(true);
  };

  const calculateWorkoutStats = () => {
    const totalSets = exercises.reduce(
      (sum, ex) => sum + (parseInt(ex.sets) || 0),
      0,
    );
    const estimatedCalories = totalSets * 15; // Simple estimation
    return { totalSets, estimatedCalories };
  };

  const handleSaveWorkout = () => {
    // Here you would save to your backend
    const workoutData = {
      name: workoutName || `${selectedType} Workout`,
      type: selectedType,
      date: selectedDate.toISOString(),
      duration,
      notes,
      exercises,
      ...calculateWorkoutStats(),
    };

    console.log("Saving workout:", workoutData);
    alert("Workout logged successfully!");
    navigation.goBack();
  };

  const WorkoutTypeCard = ({ type }) => (
    <TouchableOpacity
      style={[
        styles.typeCard,
        { borderColor: selectedType === type.name ? type.color : "#e0e0e0" },
      ]}
      onPress={() => {
        setSelectedType(type.name);
        setWorkoutName(type.name + " Workout");
        setShowTypeModal(false);
      }}
    >
      <View style={[styles.typeIcon, { backgroundColor: type.color + "20" }]}>
        <Icon name={type.icon} size={24} color={type.color} />
      </View>
      <Text style={styles.typeName}>{type.name}</Text>
    </TouchableOpacity>
  );

  const ExerciseItem = ({ exercise, index }) => (
    <Card style={styles.exerciseCard}>
      <Card.Content>
        <View style={styles.exerciseHeader}>
          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseName}>{exercise.name}</Text>
            <View style={styles.exerciseDetails}>
              <Text style={styles.exerciseDetail}>{exercise.sets} sets</Text>
              {exercise.reps && (
                <Text style={styles.exerciseDetail}>
                  • {exercise.reps} reps
                </Text>
              )}
              {exercise.weight && (
                <Text style={styles.exerciseDetail}>
                  • {exercise.weight} kg
                </Text>
              )}
            </View>
          </View>
          <IconButton
            icon="close"
            size={20}
            onPress={() => handleRemoveExercise(exercise.id)}
            style={styles.removeButton}
          />
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => navigation.goBack()}
          />
          <Text style={styles.headerTitle}>Log Workout</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Workout Info Card */}
        <Card style={styles.sectionCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Workout Details</Text>

            {/* Workout Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Workout Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Morning Chest Workout"
                value={workoutName}
                onChangeText={setWorkoutName}
              />
            </View>

            {/* Workout Type Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Workout Type</Text>
              <TouchableOpacity
                style={styles.typeSelector}
                onPress={() => setShowTypeModal(true)}
              >
                {selectedType ? (
                  <View style={styles.selectedType}>
                    <Icon
                      name={
                        workoutTypes.find((t) => t.name === selectedType)
                          ?.icon || "dumbbell"
                      }
                      size={20}
                      color="#fff"
                    />
                    <Text style={styles.selectedTypeText}>{selectedType}</Text>
                  </View>
                ) : (
                  <Text style={styles.placeholderText}>
                    Select workout type
                  </Text>
                )}
                <Icon name="chevron-down" size={20} color="#666" />
              </TouchableOpacity>
            </View>

            {/* Date and Duration */}
            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.inputLabel}>Date</Text>
                <TouchableOpacity
                  style={styles.input}
                  onPress={() => setShowDatePicker(true)}
                >
                  <Text style={styles.dateText}>
                    {selectedDate.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </Text>
                  <Icon name="calendar" size={20} color="#666" />
                </TouchableOpacity>
              </View>

              <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                <Text style={styles.inputLabel}>Duration</Text>
                <View style={styles.durationInput}>
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="45"
                    value={duration}
                    onChangeText={setDuration}
                    keyboardType="numeric"
                  />
                  <Text style={styles.durationUnit}>min</Text>
                </View>
              </View>
            </View>

            {/* Notes */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Notes</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="How did it feel? Any PRs?"
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={3}
              />
            </View>
          </Card.Content>
        </Card>

        {/* Exercises Section */}
        <Card style={styles.sectionCard}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Exercises</Text>
              <Text style={styles.exerciseCount}>
                {exercises.length} exercises
              </Text>
            </View>

            {exercises.length === 0 ? (
              <View style={styles.emptyState}>
                <Icon name="dumbbell" size={48} color="#e0e0e0" />
                <Text style={styles.emptyStateText}>
                  No exercises added yet
                </Text>
                <Text style={styles.emptyStateSubtext}>
                  Add your first exercise to track your workout
                </Text>
              </View>
            ) : (
              exercises.map((exercise, index) => (
                <ExerciseItem
                  key={exercise.id}
                  exercise={exercise}
                  index={index}
                />
              ))
            )}

            <Button
              mode="contained"
              style={styles.addButton}
              icon="plus"
              onPress={() => setShowExerciseModal(true)}
            >
              Add Exercise
            </Button>
          </Card.Content>
        </Card>

        {/* Quick Add Exercises */}
        <Card style={styles.sectionCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Quick Add</Text>
            <Text style={styles.sectionSubtitle}>Common exercises</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.quickAddScroll}
            >
              {suggestedExercises.map((exercise) => (
                <TouchableOpacity
                  key={exercise.id}
                  style={styles.quickAddCard}
                  onPress={() => handleQuickAddExercise(exercise.name)}
                >
                  <Icon name={exercise.icon} size={24} color="#4ECDC4" />
                  <Text style={styles.quickAddName} numberOfLines={1}>
                    {exercise.name}
                  </Text>
                  <Text style={styles.quickAddCategory}>
                    {exercise.category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Card.Content>
        </Card>

        {/* Summary Card */}
        {exercises.length > 0 && (
          <Card style={styles.summaryCard}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Workout Summary</Text>
              <View style={styles.summaryStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>
                    {calculateWorkoutStats().totalSets}
                  </Text>
                  <Text style={styles.statLabel}>Total Sets</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{exercises.length}</Text>
                  <Text style={styles.statLabel}>Exercises</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>
                    {calculateWorkoutStats().estimatedCalories}
                  </Text>
                  <Text style={styles.statLabel}>Est. Calories</Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        )}
      </ScrollView>

      {/* Save Button */}
      <View style={styles.footer}>
        <Button
          mode="contained"
          style={styles.saveButton}
          onPress={handleSaveWorkout}
          disabled={exercises.length === 0}
        >
          Save Workout
        </Button>
      </View>

      {/* Workout Type Modal */}
      <Modal
        visible={showTypeModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowTypeModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Workout Type</Text>
              <IconButton
                icon="close"
                size={24}
                onPress={() => setShowTypeModal(false)}
              />
            </View>
            <FlatList
              data={workoutTypes}
              renderItem={({ item }) => <WorkoutTypeCard type={item} />}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              contentContainerStyle={styles.typeGrid}
            />
          </View>
        </View>
      </Modal>

      {/* Add Exercise Modal */}
      <Modal
        visible={showExerciseModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowExerciseModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Exercise</Text>
              <IconButton
                icon="close"
                size={24}
                onPress={() => setShowExerciseModal(false)}
              />
            </View>
            <ScrollView>
              <View style={styles.modalInputGroup}>
                <Text style={styles.modalInputLabel}>Exercise Name</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="e.g., Bench Press"
                  value={newExercise.name}
                  onChangeText={(text) =>
                    setNewExercise({ ...newExercise, name: text })
                  }
                />
              </View>

              <View style={styles.row}>
                <View
                  style={[styles.modalInputGroup, { flex: 1, marginRight: 8 }]}
                >
                  <Text style={styles.modalInputLabel}>Sets</Text>
                  <TextInput
                    style={styles.modalInput}
                    placeholder="3"
                    value={newExercise.sets}
                    onChangeText={(text) =>
                      setNewExercise({ ...newExercise, sets: text })
                    }
                    keyboardType="numeric"
                  />
                </View>
                <View
                  style={[styles.modalInputGroup, { flex: 1, marginLeft: 8 }]}
                >
                  <Text style={styles.modalInputLabel}>Reps</Text>
                  <TextInput
                    style={styles.modalInput}
                    placeholder="10"
                    value={newExercise.reps}
                    onChangeText={(text) =>
                      setNewExercise({ ...newExercise, reps: text })
                    }
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalInputLabel}>Weight (optional)</Text>
                <View style={styles.weightInput}>
                  <TextInput
                    style={[styles.modalInput, { flex: 1 }]}
                    placeholder="60"
                    value={newExercise.weight}
                    onChangeText={(text) =>
                      setNewExercise({ ...newExercise, weight: text })
                    }
                    keyboardType="numeric"
                  />
                  <Text style={styles.weightUnit}>kg</Text>
                </View>
              </View>

              <Button
                mode="contained"
                style={styles.modalSaveButton}
                onPress={handleAddExercise}
                disabled={!newExercise.name || !newExercise.sets}
              >
                Add to Workout
              </Button>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="default"
          onChange={(event, date) => {
            setShowDatePicker(false);
            if (date) setSelectedDate(date);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  sectionCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
  },
  typeSelector: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedType: {
    flexDirection: "row",
    alignItems: "center",
  },
  selectedTypeText: {
    fontSize: 16,
    color: "#333",
    marginLeft: 8,
  },
  placeholderText: {
    fontSize: 16,
    color: "#999",
  },
  dateText: {
    fontSize: 16,
    color: "#333",
  },
  durationInput: {
    flexDirection: "row",
    alignItems: "center",
  },
  durationUnit: {
    fontSize: 16,
    color: "#666",
    marginLeft: 8,
    position: "absolute",
    right: 16,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  exerciseCount: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
    textAlign: "center",
  },
  addButton: {
    marginTop: 16,
    backgroundColor: "#4ECDC4",
  },
  exerciseCard: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    marginBottom: 8,
  },
  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  exerciseDetails: {
    flexDirection: "row",
    alignItems: "center",
  },
  exerciseDetail: {
    fontSize: 14,
    color: "#666",
    marginRight: 8,
  },
  removeButton: {
    margin: 0,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
  },
  quickAddScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  quickAddCard: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 120,
    alignItems: "center",
  },
  quickAddName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginTop: 8,
    textAlign: "center",
  },
  quickAddCategory: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  summaryStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#e0e0e0",
  },
  footer: {
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  saveButton: {
    backgroundColor: "#4ECDC4",
    paddingVertical: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  typeGrid: {
    padding: 16,
  },
  typeCard: {
    flex: 1,
    margin: 8,
    padding: 16,
    borderWidth: 2,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  typeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  typeName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
  modalInputGroup: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  modalInputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  weightInput: {
    flexDirection: "row",
    alignItems: "center",
  },
  weightUnit: {
    fontSize: 16,
    color: "#666",
    marginLeft: 8,
    position: "absolute",
    right: 16,
  },
  modalSaveButton: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: "#4ECDC4",
  },
});
