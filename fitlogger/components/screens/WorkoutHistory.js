import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from "react-native";
import {
  Text,
  Button,
  Card,
  IconButton,
  Searchbar,
  Divider,
  Avatar,
} from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const { width } = Dimensions.get("window");

export default function WorkoutHistoryScreen({ navigation }) {
  const [workouts, setWorkouts] = useState([
    {
      id: "1",
      name: "Chest & Triceps Blast",
      type: "Chest",
      date: new Date(2024, 1, 15, 9, 30),
      duration: 65,
      calories: 420,
      exercises: 8,
      sets: 24,
      notes: "Felt strong today! New PR on bench press.",
      completed: true,
      favorite: true,
    },
    {
      id: "2",
      name: "Leg Day Power",
      type: "Legs",
      date: new Date(2024, 1, 14, 11, 0),
      duration: 75,
      calories: 520,
      exercises: 6,
      sets: 30,
      notes: "Quad focused, heavy squats",
      completed: true,
      favorite: false,
    },
    {
      id: "3",
      name: "Morning Cardio Session",
      type: "Cardio",
      date: new Date(2024, 1, 13, 7, 0),
      duration: 45,
      calories: 380,
      exercises: 3,
      sets: 0,
      notes: "Steady state 5k run",
      completed: true,
      favorite: true,
    },
    {
      id: "4",
      name: "Back & Biceps",
      type: "Back",
      date: new Date(2024, 1, 12, 18, 30),
      duration: 70,
      calories: 450,
      exercises: 7,
      sets: 28,
      notes: "",
      completed: true,
      favorite: false,
    },
    {
      id: "5",
      name: "Shoulder Burn",
      type: "Shoulders",
      date: new Date(2024, 1, 10, 10, 0),
      duration: 55,
      calories: 390,
      exercises: 5,
      sets: 20,
      notes: "Delts on fire",
      completed: true,
      favorite: true,
    },
    {
      id: "6",
      name: "HIIT Circuit",
      type: "HIIT",
      date: new Date(2024, 1, 8, 16, 0),
      duration: 40,
      calories: 480,
      exercises: 10,
      sets: 20,
      notes: "Tabata intervals",
      completed: true,
      favorite: false,
    },
    {
      id: "7",
      name: "Active Recovery",
      type: "Yoga",
      date: new Date(2024, 1, 7, 8, 0),
      duration: 60,
      calories: 280,
      exercises: 12,
      sets: 0,
      notes: "Morning flow session",
      completed: true,
      favorite: true,
    },
  ]);

  const [filteredWorkouts, setFilteredWorkouts] = useState(workouts);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalTime: 0,
    totalCalories: 0,
    favoriteWorkouts: 0,
  });

  const workoutTypes = [
    { id: "all", name: "All", icon: "dumbbell", color: "#4ECDC4" },
    { id: "Chest", name: "Chest", icon: "arm-flex", color: "#FF6B6B" },
    { id: "Legs", name: "Legs", icon: "run", color: "#FFD166" },
    { id: "Back", name: "Back", icon: "weight-lifter", color: "#95E1D3" },
    { id: "Cardio", name: "Cardio", icon: "heart-pulse", color: "#6C63FF" },
    { id: "HIIT", name: "HIIT", icon: "lightning-bolt", color: "#FF8E53" },
  ];

  useEffect(() => {
    calculateStats();
    filterWorkouts();
  }, [selectedType, searchQuery]);

  const calculateStats = () => {
    const totalWorkouts = workouts.length;
    const totalTime = workouts.reduce((sum, w) => sum + w.duration, 0);
    const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);
    const favoriteWorkouts = workouts.filter((w) => w.favorite).length;

    setStats({ totalWorkouts, totalTime, totalCalories, favoriteWorkouts });
  };

  const filterWorkouts = () => {
    let filtered = [...workouts];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (workout) =>
          workout.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          workout.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (workout.notes &&
            workout.notes.toLowerCase().includes(searchQuery.toLowerCase())),
      );
    }

    // Apply type filter
    if (selectedType !== "all") {
      filtered = filtered.filter((workout) => workout.type === selectedType);
    }

    setFilteredWorkouts(filtered);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      calculateStats();
      setRefreshing(false);
    }, 1000);
  };

  const handleToggleFavorite = (id) => {
    setWorkouts(
      workouts.map((workout) =>
        workout.id === id
          ? { ...workout, favorite: !workout.favorite }
          : workout,
      ),
    );
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getWorkoutIcon = (type) => {
    const typeMap = {
      Chest: "arm-flex",
      Legs: "run",
      Cardio: "heart-pulse",
      Back: "weight-lifter",
      Shoulders: "arm-flex-outline",
      HIIT: "lightning-bolt",
      Yoga: "yoga",
    };
    return typeMap[type] || "dumbbell";
  };

  const WorkoutCard = ({ workout }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("WorkoutDetails", { workout })}
      activeOpacity={0.9}
    >
      <Card style={styles.workoutCard}>
        <Card.Content>
          <View style={styles.workoutHeader}>
            <View style={styles.workoutIconContainer}>
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor:
                      workoutTypes.find((t) => t.id === workout.type)?.color ||
                      "#4ECDC4",
                  },
                ]}
              >
                <Icon
                  name={getWorkoutIcon(workout.type)}
                  size={20}
                  color="#fff"
                />
              </View>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName} numberOfLines={1}>
                  {workout.name}
                </Text>
                <Text style={styles.workoutType}>{workout.type}</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                handleToggleFavorite(workout.id);
              }}
              style={styles.favoriteButton}
            >
              <Icon
                name={workout.favorite ? "heart" : "heart-outline"}
                size={20}
                color={workout.favorite ? "#FF6B6B" : "#999"}
              />
            </TouchableOpacity>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.workoutStats}>
            <View style={styles.statItem}>
              <Icon name="clock-outline" size={16} color="#666" />
              <Text style={styles.statText}>
                {formatDuration(workout.duration)}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="fire" size={16} color="#FF6B6B" />
              <Text style={styles.statText}>{workout.calories} cal</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="dumbbell" size={16} color="#4ECDC4" />
              <Text style={styles.statText}>{workout.exercises} ex</Text>
            </View>
          </View>

          <View style={styles.workoutFooter}>
            <Text style={styles.workoutDate}>
              {workout.date.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
              {" • "}
              {workout.date
                .toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })
                .replace(" ", "")
                .toLowerCase()}
            </Text>
            {workout.notes ? (
              <View style={styles.notesBadge}>
                <Icon name="note-text" size={12} color="#666" />
                <Text style={styles.notesText}>Notes</Text>
              </View>
            ) : null}
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  const StatCard = ({ title, value, icon, color }) => (
    <View style={styles.statCard}>
      <View
        style={[styles.statIconContainer, { backgroundColor: `${color}20` }]}
      >
        <Icon name={icon} size={24} color={color} />
      </View>
      <View style={styles.statContent}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
      </View>
    </View>
  );

  const TypeFilter = ({ type }) => (
    <TouchableOpacity
      style={[
        styles.typeFilter,
        selectedType === type.id && { backgroundColor: type.color },
      ]}
      onPress={() => setSelectedType(type.id)}
    >
      <Icon
        name={type.icon}
        size={18}
        color={selectedType === type.id ? "#fff" : type.color}
      />
      <Text
        style={[
          styles.typeFilterText,
          selectedType === type.id && styles.selectedTypeFilterText,
        ]}
      >
        {type.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => navigation.goBack()}
          />
          <Text style={styles.headerTitle}>Workout History</Text>
        </View>
        <IconButton
          icon="plus"
          size={24}
          onPress={() => navigation.navigate("LogWorkout")}
          style={styles.addButton}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={["#4ECDC4"]}
          />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Search workouts..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            iconColor="#4ECDC4"
            inputStyle={styles.searchInput}
          />
          {searchQuery ? (
            <TouchableOpacity
              onPress={() => setSearchQuery("")}
              style={styles.clearSearch}
            >
              <Icon name="close" size={20} color="#999" />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Stats Overview */}
        <View style={styles.statsContainer}>
          <StatCard
            title="Total Workouts"
            value={stats.totalWorkouts}
            icon="dumbbell"
            color="#4ECDC4"
          />
          <StatCard
            title="Total Time"
            value={formatDuration(stats.totalTime)}
            icon="clock"
            color="#FF6B6B"
          />
          <StatCard
            title="Calories"
            value={stats.totalCalories.toLocaleString()}
            icon="fire"
            color="#FFD166"
          />
          <StatCard
            title="Favorites"
            value={stats.favoriteWorkouts}
            icon="heart"
            color="#FF6B6B"
          />
        </View>

        {/* Type Filters */}
        <View style={styles.filtersContainer}>
          <Text style={styles.sectionTitle}>Filter by Type</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScrollContent}
          >
            {workoutTypes.map((type) => (
              <TypeFilter key={type.id} type={type} />
            ))}
          </ScrollView>
        </View>

        {/* Workouts List */}
        <View style={styles.workoutsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Recent Workouts ({filteredWorkouts.length})
            </Text>
            {filteredWorkouts.length > 0 && (
              <TouchableOpacity onPress={() => setSelectedType("all")}>
                <Text style={styles.clearFilters}>Clear filters</Text>
              </TouchableOpacity>
            )}
          </View>

          {filteredWorkouts.length > 0 ? (
            filteredWorkouts.map((workout) => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))
          ) : (
            <Card style={styles.emptyStateCard}>
              <Card.Content style={styles.emptyStateContent}>
                <View style={styles.emptyIconContainer}>
                  <Icon name="magnify" size={48} color="#e0e0e0" />
                </View>
                <Text style={styles.emptyStateTitle}>
                  {searchQuery ? "No workouts found" : "No workouts yet"}
                </Text>
                <Text style={styles.emptyStateText}>
                  {searchQuery
                    ? "Try different search terms or clear filters"
                    : "Start your fitness journey by logging your first workout!"}
                </Text>
                <Button
                  mode="contained"
                  icon="plus"
                  onPress={() => navigation.navigate("LogWorkout")}
                  style={styles.emptyStateButton}
                  contentStyle={styles.buttonContent}
                >
                  {searchQuery ? "Clear & Add New" : "Log First Workout"}
                </Button>
                {searchQuery && (
                  <Button
                    mode="outlined"
                    onPress={() => {
                      setSearchQuery("");
                      setSelectedType("all");
                    }}
                    style={styles.clearSearchButton}
                    contentStyle={styles.buttonContent}
                  >
                    Clear Search
                  </Button>
                )}
              </Card.Content>
            </Card>
          )}
        </View>

        {/* Bottom Padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>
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
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 8,
  },
  addButton: {
    marginRight: -8,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  searchContainer: {
    position: "relative",
    padding: 16,
    backgroundColor: "#fff",
  },
  searchBar: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    elevation: 0,
    height: 48,
  },
  searchInput: {
    fontSize: 14,
  },
  clearSearch: {
    position: "absolute",
    right: 28,
    top: 28,
    padding: 8,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 12,
  },
  statCard: {
    width: (width - 56) / 2,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  statTitle: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  filtersContainer: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  filtersScrollContent: {
    paddingRight: 16,
  },
  typeFilter: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
    borderColor: "#e0e0e0",
    backgroundColor: "#fff",
  },
  typeFilterText: {
    fontSize: 14,
    color: "#666",
    marginLeft: 6,
    fontWeight: "500",
  },
  selectedTypeFilterText: {
    color: "#fff",
    fontWeight: "600",
  },
  workoutsContainer: {
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  clearFilters: {
    fontSize: 14,
    color: "#4ECDC4",
    fontWeight: "500",
  },
  workoutCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  workoutHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  workoutIconContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  workoutType: {
    fontSize: 12,
    color: "#666",
  },
  favoriteButton: {
    padding: 4,
  },
  divider: {
    marginVertical: 8,
    backgroundColor: "#f0f0f0",
  },
  workoutStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  statText: {
    fontSize: 14,
    color: "#333",
    marginLeft: 6,
    fontWeight: "500",
  },
  workoutFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  workoutDate: {
    fontSize: 12,
    color: "#666",
  },
  notesBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  notesText: {
    fontSize: 11,
    color: "#666",
    marginLeft: 4,
  },
  emptyStateCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginTop: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  emptyStateContent: {
    alignItems: "center",
    paddingVertical: 32,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  emptyStateText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
    paddingHorizontal: 16,
    lineHeight: 20,
  },
  emptyStateButton: {
    backgroundColor: "#4ECDC4",
    marginBottom: 12,
    borderRadius: 12,
  },
  clearSearchButton: {
    borderColor: "#4ECDC4",
    borderRadius: 12,
  },
  buttonContent: {
    height: 44,
  },
  bottomPadding: {
    height: 24,
  },
});
