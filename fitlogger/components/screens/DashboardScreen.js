import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import {
  Text,
  Button,
  Card,
  ProgressBar,
  Avatar,
  Chip,
  IconButton,
} from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const { width } = Dimensions.get("window");

export default function DashboardScreen({ navigation }) {
  const [selectedDate] = useState(new Date());
  const [workoutStats] = useState({
    thisWeek: 4,
    lastWeek: 3,
    caloriesBurned: 1200,
    activeDays: 5,
  });

  const [measurements] = useState({
    weight: 75.5,
    chest: 102,
    waist: 86,
    arms: 38,
    lastUpdated: "2 days ago",
  });

  const [recentWorkouts] = useState([
    {
      id: 1,
      type: "Chest & Triceps",
      duration: "45 min",
      date: "Today",
      calories: 320,
      icon: "arm-flex",
    },
    {
      id: 2,
      type: "Leg Day",
      duration: "60 min",
      date: "Yesterday",
      calories: 450,
      icon: "run",
    },
    {
      id: 3,
      type: "Cardio",
      duration: "30 min",
      date: "2 days ago",
      calories: 280,
      icon: "heart-pulse",
    },
  ]);

  const QuickActionButton = ({ icon, label, color, onPress }) => (
    <TouchableOpacity style={styles.quickActionButton} onPress={onPress}>
      <View style={[styles.actionIcon, { backgroundColor: color }]}>
        <Icon name={icon} size={24} color="#fff" />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );

  const MeasurementCard = ({ title, value, unit, icon, trend }) => (
    <View style={styles.measurementCard}>
      <View style={styles.measurementHeader}>
        <Icon name={icon} size={20} color="#666" />
        {trend && (
          <Text
            style={[
              styles.trendBadge,
              { backgroundColor: trend > 0 ? "#4CAF5020" : "#F4433620" },
            ]}
          >
            <Icon
              name={trend > 0 ? "arrow-up" : "arrow-down"}
              size={12}
              color={trend > 0 ? "#4CAF50" : "#F44336"}
            />
            <Text
              style={[
                styles.trendText,
                { color: trend > 0 ? "#4CAF50" : "#F44336" },
              ]}
            >
              {Math.abs(trend)}
            </Text>
          </Text>
        )}
      </View>
      <Text style={styles.measurementTitle}>{title}</Text>
      <Text style={styles.measurementValue}>
        {value}
        <Text style={styles.measurementUnit}>{unit}</Text>
      </Text>
    </View>
  );

  const WorkoutIcon = ({ type }) => {
    const icons = {
      "Chest & Triceps": "arm-flex",
      "Leg Day": "run",
      Cardio: "heart-pulse",
      "Back & Biceps": "weight-lifter",
      Shoulders: "arm-flex-outline",
      "Full Body": "weight-lifter",
      Yoga: "yoga",
    };
    return <Icon name={icons[type] || "dumbbell"} size={20} color="#FF6B6B" />;
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning, Alex! 👋</Text>
            <Text style={styles.date}>
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
            <Avatar.Image
              size={50}
              source={{
                uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
              }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Stats Overview */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>This Week's Summary</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <View
                  style={[
                    styles.statIconContainer,
                    { backgroundColor: "#4ECDC420" },
                  ]}
                >
                  <Icon name="dumbbell" size={20} color="#4ECDC4" />
                </View>
                <Text style={styles.statValue}>{workoutStats.thisWeek}</Text>
                <Text style={styles.statLabel}>Workouts</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <View
                  style={[
                    styles.statIconContainer,
                    { backgroundColor: "#FF6B6B20" },
                  ]}
                >
                  <Icon name="fire" size={20} color="#FF6B6B" />
                </View>
                <Text style={styles.statValue}>
                  {workoutStats.caloriesBurned}
                </Text>
                <Text style={styles.statLabel}>Calories</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <View
                  style={[
                    styles.statIconContainer,
                    { backgroundColor: "#FFD16620" },
                  ]}
                >
                  <Icon name="calendar-check" size={20} color="#FFD166" />
                </View>
                <Text style={styles.statValue}>
                  {workoutStats.activeDays}/7
                </Text>
                <Text style={styles.statLabel}>Active Days</Text>
                <ProgressBar
                  progress={workoutStats.activeDays / 7}
                  color="#FFD166"
                  style={styles.activeDaysProgress}
                />
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <QuickActionButton
              icon="dumbbell"
              label="Log Workout"
              color="#FF6B6B"
              onPress={() => navigation.navigate("LogWorkout")}
            />
            <QuickActionButton
              icon="tape-measure"
              label="Add Measurement"
              color="#4ECDC4"
              onPress={() => navigation.navigate("AddMeasurement")}
            />
            <QuickActionButton
              icon="camera"
              label="Capture Progress"
              color="#FFD166"
              onPress={() => navigation.navigate("Capture")}
            />
            <QuickActionButton
              icon="calendar-check"
              label="History"
              color="#95E1D3"
              onPress={() => navigation.navigate("WorkoutHistory")}
            />
          </View>
        </View>

        {/* Recent Workouts */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Workouts</Text>
            <Button
              mode="text"
              onPress={() => navigation.navigate("WorkoutHistory")}
              labelStyle={styles.viewAllButton}
            >
              View All
            </Button>
          </View>

          {recentWorkouts.map((workout) => (
            <TouchableOpacity
              key={workout.id}
              style={styles.workoutCard}
              onPress={() => navigation.navigate("WorkoutDetails", { workout })}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.workoutIconContainer,
                  { backgroundColor: "#FF6B6B20" },
                ]}
              >
                <WorkoutIcon type={workout.type} />
              </View>
              <View style={styles.workoutContent}>
                <Text style={styles.workoutType}>{workout.type}</Text>
                <View style={styles.workoutMeta}>
                  <View style={styles.workoutMetaItem}>
                    <Icon name="clock-outline" size={14} color="#666" />
                    <Text style={styles.workoutMetaText}>
                      {workout.duration}
                    </Text>
                  </View>
                  <View style={styles.workoutMetaItem}>
                    <Icon name="fire" size={14} color="#FF6B6B" />
                    <Text style={styles.workoutMetaText}>
                      {workout.calories} cal
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.workoutDate}>
                <Text style={styles.workoutDateText}>{workout.date}</Text>
                <Icon name="chevron-right" size={20} color="#999" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Measurements */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Measurements</Text>
            <Text style={styles.lastUpdated}>
              Updated {measurements.lastUpdated}
            </Text>
          </View>

          <Card style={styles.measurementsCard}>
            <Card.Content>
              <View style={styles.measurementsGrid}>
                {/* Row 1 */}
                <View style={styles.measurementsRow}>
                  <MeasurementCard
                    title="Weight"
                    value={measurements.weight}
                    unit="kg"
                    icon="scale-bathroom"
                    trend={-0.5}
                  />
                  <View style={styles.measurementSpacer} />
                  <MeasurementCard
                    title="Chest"
                    value={measurements.chest}
                    unit="cm"
                    icon="human-male-height"
                    trend={+1}
                  />
                </View>

                {/* Row 2 */}
                <View style={styles.measurementsRow}>
                  <MeasurementCard
                    title="Waist"
                    value={measurements.waist}
                    unit="cm"
                    icon="human-male"
                    trend={-2}
                  />
                  <View style={styles.measurementSpacer} />
                  <MeasurementCard
                    title="Arms"
                    value={measurements.arms}
                    unit="cm"
                    icon="arm-flex"
                    trend={+0.5}
                  />
                </View>
              </View>
              <Button
                mode="contained"
                style={styles.updateButton}
                icon="plus"
                onPress={() => navigation.navigate("AddMeasurement")}
                contentStyle={styles.buttonContent}
              >
                Update Measurements
              </Button>
            </Card.Content>
          </Card>
        </View>

        {/* Daily Goal */}
        <View style={styles.sectionContainer}>
          <Card style={styles.goalCard}>
            <Card.Content>
              <View style={styles.goalHeader}>
                <Text style={styles.sectionTitle}>Daily Goal</Text>
                <Text style={styles.goalProgress}>3/5 completed</Text>
              </View>
              <ProgressBar
                progress={0.6}
                color="#4ECDC4"
                style={styles.goalProgressBar}
              />
              <View style={styles.goalTasks}>
                <View style={styles.goalTask}>
                  <Icon name="check-circle" size={20} color="#4CAF50" />
                  <Text style={styles.goalTaskText}>Morning Workout</Text>
                </View>
                <View style={styles.goalTask}>
                  <Icon name="check-circle" size={20} color="#4CAF50" />
                  <Text style={styles.goalTaskText}>Drink 2L Water</Text>
                </View>
                <View style={styles.goalTask}>
                  <Icon name="check-circle" size={20} color="#4CAF50" />
                  <Text style={styles.goalTaskText}>Protein Intake</Text>
                </View>
                <View style={styles.goalTask}>
                  <Icon name="circle-outline" size={20} color="#ddd" />
                  <Text style={styles.goalTaskText}>Evening Walk</Text>
                </View>
                <View style={styles.goalTask}>
                  <Icon name="circle-outline" size={20} color="#ddd" />
                  <Text style={styles.goalTaskText}>8 Hours Sleep</Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Motivational Quote */}
        <View style={styles.sectionContainer}>
          <Card style={styles.quoteCard}>
            <Card.Content>
              <View style={styles.quoteHeader}>
                <Icon name="lightbulb-on" size={24} color="#FFD166" />
                <Text style={styles.quoteTitle}>Fit Tip of the Day</Text>
              </View>
              <Text style={styles.quoteText}>
                "Consistency is more important than intensity. A 20-minute daily
                workout is better than a 2-hour session once a week."
              </Text>
            </Card.Content>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  date: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  avatar: {
    backgroundColor: "#4ECDC4",
  },
  statsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#f0f0f0",
  },
  statIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
  },
  activeDaysProgress: {
    height: 4,
    width: 60,
    marginTop: 6,
    borderRadius: 2,
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  viewAllButton: {
    fontSize: 14,
    color: "#4ECDC4",
    fontWeight: "500",
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  quickActionButton: {
    alignItems: "center",
    width: (width - 48) / 4,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  actionLabel: {
    fontSize: 12,
    color: "#333",
    textAlign: "center",
    fontWeight: "500",
  },
  workoutCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  workoutIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  workoutContent: {
    flex: 1,
  },
  workoutType: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  workoutMeta: {
    flexDirection: "row",
  },
  workoutMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },
  workoutMetaText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 4,
  },
  workoutDate: {
    flexDirection: "row",
    alignItems: "center",
  },
  workoutDateText: {
    fontSize: 12,
    color: "#666",
    marginRight: 4,
  },
  measurementsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
  },
  measurementsGrid: {
    // Removed flexDirection: 'row' and flexWrap: 'wrap'
  },
  measurementsRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  measurementSpacer: {
    width: 12,
  },
  measurementCard: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
  },
  measurementHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  measurementTitle: {
    fontSize: 12,
    color: "#666",
    marginBottom: 6,
    fontWeight: "500",
  },
  measurementValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  measurementUnit: {
    fontSize: 14,
    color: "#666",
    marginLeft: 2,
    fontWeight: "normal",
  },
  trendBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  trendText: {
    fontSize: 11,
    fontWeight: "600",
    marginLeft: 2,
  },
  lastUpdated: {
    fontSize: 12,
    color: "#666",
  },
  updateButton: {
    marginTop: 12,
    backgroundColor: "#4ECDC4",
    borderRadius: 12,
  },
  buttonContent: {
    height: 44,
  },
  goalCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
  },
  goalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  goalProgress: {
    fontSize: 14,
    color: "#4CAF50",
    fontWeight: "500",
  },
  goalProgressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 16,
    backgroundColor: "#f0f0f0",
  },
  goalTasks: {
    marginTop: 4,
  },
  goalTask: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  goalTaskText: {
    marginLeft: 12,
    fontSize: 14,
    color: "#333",
  },
  quoteCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#FFD166",
  },
  quoteHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  quoteTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginLeft: 8,
  },
  quoteText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
    fontStyle: "italic",
  },
});
