import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from "react-native";
import {
  Text,
  Button,
  Card,
  Divider,
  IconButton,
  TextInput,
  Chip,
  Avatar,
} from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState({
    name: "Rohit Gusain",
    email: "rohitgusain792@gmail.com",
    phone: "+1 (555) 123-4567",
    age: "28",
    height: "180", // cm
    weight: "75.5", // kg
    gender: "male",
    fitnessGoal: "Build Muscle",
    activityLevel: "Active (4-5 days/week)",
    joinDate: "January 2024",
    profileImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...user });
  const [notifications, setNotifications] = useState({
    workoutReminders: true,
    measurementReminders: false,
    weeklyProgress: true,
    newFeatures: true,
  });

  const fitnessGoals = [
    "Build Muscle",
    "Lose Weight",
    "Maintain",
    "Improve Endurance",
    "General Fitness",
  ];
  const activityLevels = [
    "Sedentary",
    "Lightly Active",
    "Active",
    "Very Active",
    "Athlete",
  ];

  const handleSaveProfile = () => {
    // Validate data
    if (!editData.name.trim()) {
      Alert.alert("Error", "Please enter your name");
      return;
    }

    setUser(editData);
    setIsEditing(false);
    Alert.alert("Success", "Profile updated successfully");
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => navigation.replace("Login"),
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This action cannot be undone. All your data will be permanently deleted.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            Alert.alert("Account Deleted", "Your account has been deleted");
            navigation.replace("Login");
          },
        },
      ],
    );
  };

  const handleImagePick = () => {
    Alert.alert(
      "Change Profile Picture",
      "This feature will be available soon!",
      [{ text: "OK" }],
    );
  };

  const ProfileSection = ({ title, children, icon }) => (
    <Card style={styles.sectionCard}>
      <Card.Content>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            {icon && (
              <Icon
                name={icon}
                size={20}
                color="#4ECDC4"
                style={styles.sectionIcon}
              />
            )}
            <Text style={styles.sectionTitle}>{title}</Text>
          </View>
          {title === "Personal Info" && (
            <Button
              mode="text"
              onPress={() => setIsEditing(!isEditing)}
              style={styles.editButton}
            >
              {isEditing ? "Cancel" : "Edit"}
            </Button>
          )}
        </View>
        {children}
      </Card.Content>
    </Card>
  );

  const SettingItem = ({
    icon,
    label,
    value,
    type = "text",
    onPress,
    rightComponent,
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIconContainer}>
          <Icon name={icon} size={20} color="#4ECDC4" />
        </View>
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      {rightComponent ? (
        rightComponent
      ) : (
        <View style={styles.settingRight}>
          {type === "switch" ? (
            <Switch
              value={value}
              onValueChange={onPress}
              trackColor={{ false: "#767577", true: "#4ECDC4" }}
              thumbColor={value ? "#fff" : "#f4f3f4"}
            />
          ) : (
            <>
              <Text style={styles.settingValue}>{value}</Text>
              <Icon name="chevron-right" size={20} color="#999" />
            </>
          )}
        </View>
      )}
    </TouchableOpacity>
  );

  const InfoField = ({
    label,
    value,
    isEditing: editing,
    field,
    keyboardType = "default",
  }) => (
    <View style={styles.infoField}>
      <Text style={styles.infoLabel}>{label}</Text>
      {editing ? (
        <TextInput
          value={editData[field]}
          onChangeText={(text) => setEditData({ ...editData, [field]: text })}
          style={styles.editInput}
          mode="outlined"
          keyboardType={keyboardType}
        />
      ) : (
        <Text style={styles.infoValue}>{value}</Text>
      )}
    </View>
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
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Profile Header */}
        <Card style={styles.profileHeaderCard}>
          <Card.Content>
            <View style={styles.profileHeader}>
              <TouchableOpacity onPress={handleImagePick}>
                <Avatar.Image
                  size={100}
                  source={{ uri: user.profileImage }}
                  style={styles.avatar}
                />
                <View style={styles.cameraButton}>
                  <Icon name="camera" size={16} color="#fff" />
                </View>
              </TouchableOpacity>

              <View style={styles.profileInfo}>
                {isEditing ? (
                  <TextInput
                    value={editData.name}
                    onChangeText={(text) =>
                      setEditData({ ...editData, name: text })
                    }
                    style={styles.nameInput}
                    mode="flat"
                    theme={{ colors: { primary: "#4ECDC4" } }}
                  />
                ) : (
                  <Text style={styles.profileName}>{user.name}</Text>
                )}
                <Text style={styles.profileEmail}>{user.email}</Text>
                <Chip icon="calendar" style={styles.memberChip}>
                  Member since {user.joinDate}
                </Chip>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Personal Information */}
        <ProfileSection title="Personal Info" icon="account-circle">
          <View style={styles.infoGrid}>
            <InfoField
              label="Age"
              value={user.age + " years"}
              isEditing={isEditing}
              field="age"
              keyboardType="numeric"
            />
            <InfoField
              label="Height"
              value={user.height + " cm"}
              isEditing={isEditing}
              field="height"
              keyboardType="numeric"
            />
            <InfoField
              label="Weight"
              value={user.weight + " kg"}
              isEditing={isEditing}
              field="weight"
              keyboardType="numeric"
            />
            <InfoField
              label="Gender"
              value={user.gender.charAt(0).toUpperCase() + user.gender.slice(1)}
              isEditing={isEditing}
              field="gender"
            />
          </View>

          <Divider style={styles.divider} />

          <InfoField
            label="Phone"
            value={user.phone}
            isEditing={isEditing}
            field="phone"
            keyboardType="phone-pad"
          />

          {isEditing && (
            <Button
              mode="contained"
              style={styles.saveButton}
              onPress={handleSaveProfile}
            >
              Save Changes
            </Button>
          )}
        </ProfileSection>

        {/* Fitness Profile */}
        <ProfileSection title="Fitness Profile" icon="dumbbell">
          {isEditing ? (
            <>
              <View style={styles.editField}>
                <Text style={styles.infoLabel}>Fitness Goal</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.chipsContainer}
                >
                  {fitnessGoals.map((goal) => (
                    <TouchableOpacity
                      key={goal}
                      style={[
                        styles.chip,
                        editData.fitnessGoal === goal && styles.selectedChip,
                      ]}
                      onPress={() =>
                        setEditData({ ...editData, fitnessGoal: goal })
                      }
                    >
                      <Text
                        style={[
                          styles.chipText,
                          editData.fitnessGoal === goal &&
                            styles.selectedChipText,
                        ]}
                      >
                        {goal}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.editField}>
                <Text style={styles.infoLabel}>Activity Level</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.chipsContainer}
                >
                  {activityLevels.map((level) => (
                    <TouchableOpacity
                      key={level}
                      style={[
                        styles.chip,
                        editData.activityLevel === level && styles.selectedChip,
                      ]}
                      onPress={() =>
                        setEditData({ ...editData, activityLevel: level })
                      }
                    >
                      <Text
                        style={[
                          styles.chipText,
                          editData.activityLevel === level &&
                            styles.selectedChipText,
                        ]}
                      >
                        {level}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </>
          ) : (
            <>
              <View style={styles.fitnessStats}>
                <View style={styles.fitnessStat}>
                  <Icon name="target" size={24} color="#FF6B6B" />
                  <View style={styles.statContent}>
                    <Text style={styles.statLabel}>Fitness Goal</Text>
                    <Text style={styles.statValue}>{user.fitnessGoal}</Text>
                  </View>
                </View>
                <View style={styles.fitnessStat}>
                  <Icon name="run" size={24} color="#4ECDC4" />
                  <View style={styles.statContent}>
                    <Text style={styles.statLabel}>Activity Level</Text>
                    <Text style={styles.statValue}>{user.activityLevel}</Text>
                  </View>
                </View>
              </View>
            </>
          )}
        </ProfileSection>

        {/* App Settings */}
        <ProfileSection title="App Settings" icon="cog">
          <SettingItem
            icon="bell"
            label="Workout Reminders"
            value={notifications.workoutReminders}
            type="switch"
            onPress={() =>
              setNotifications({
                ...notifications,
                workoutReminders: !notifications.workoutReminders,
              })
            }
          />
          <SettingItem
            icon="tape-measure"
            label="Measurement Reminders"
            value={notifications.measurementReminders}
            type="switch"
            onPress={() =>
              setNotifications({
                ...notifications,
                measurementReminders: !notifications.measurementReminders,
              })
            }
          />
          <SettingItem
            icon="chart-line"
            label="Weekly Progress Reports"
            value={notifications.weeklyProgress}
            type="switch"
            onPress={() =>
              setNotifications({
                ...notifications,
                weeklyProgress: !notifications.weeklyProgress,
              })
            }
          />
          <SettingItem
            icon="rocket"
            label="New Features Updates"
            value={notifications.newFeatures}
            type="switch"
            onPress={() =>
              setNotifications({
                ...notifications,
                newFeatures: !notifications.newFeatures,
              })
            }
          />
        </ProfileSection>

        {/* More Settings */}
        <ProfileSection title="More" icon="dots-horizontal">
          <SettingItem
            icon="shield"
            label="Privacy & Security"
            value=""
            onPress={() => navigation.navigate("Privacy")}
          />
          <SettingItem
            icon="help-circle"
            label="Help & Support"
            value=""
            onPress={() => navigation.navigate("Help")}
          />
          <SettingItem
            icon="star"
            label="Rate the App"
            value=""
            onPress={() => Alert.alert("Rate App", "Coming soon!")}
          />
          <SettingItem
            icon="information"
            label="About FitLogger"
            value="v2.1.0"
            onPress={() => navigation.navigate("About")}
          />
        </ProfileSection>

        {/* Stats Summary */}
        <ProfileSection title="Your Stats" icon="chart-bar">
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statCardValue}>24</Text>
              <Text style={styles.statCardLabel}>Workouts</Text>
              <Text style={styles.statCardSubtitle}>This Month</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statCardValue}>-2.5</Text>
              <Text style={styles.statCardLabel}>kg Lost</Text>
              <Text style={styles.statCardSubtitle}>Total</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statCardValue}>96%</Text>
              <Text style={styles.statCardLabel}>Consistency</Text>
              <Text style={styles.statCardSubtitle}>Weekly Goal</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statCardValue}>42</Text>
              <Text style={styles.statCardLabel}>Days</Text>
              <Text style={styles.statCardSubtitle}>Active Streak</Text>
            </View>
          </View>
        </ProfileSection>

        {/* Danger Zone */}
        <Card style={styles.dangerCard}>
          <Card.Content>
            <Text style={styles.dangerTitle}>Danger Zone</Text>
            <Text style={styles.dangerSubtitle}>Irreversible actions</Text>

            <Button
              mode="outlined"
              style={styles.dangerButton}
              textColor="#FF6B6B"
              icon="logout"
              onPress={handleLogout}
            >
              Logout
            </Button>

            <Button
              mode="outlined"
              style={[styles.dangerButton, styles.deleteButton]}
              textColor="#F44336"
              icon="delete"
              onPress={handleDeleteAccount}
            >
              Delete Account
            </Button>
          </Card.Content>
        </Card>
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
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  profileHeaderCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    backgroundColor: "#4ECDC4",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#4ECDC4",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  profileInfo: {
    flex: 1,
    marginLeft: 20,
  },
  profileName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  nameInput: {
    backgroundColor: "transparent",
    fontSize: 24,
    fontWeight: "bold",
    paddingHorizontal: 0,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  memberChip: {
    marginTop: 8,
    backgroundColor: "#f0f0f0",
    alignSelf: "flex-start",
  },
  sectionCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  sectionIcon: {
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  editButton: {
    marginRight: -8,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  infoField: {
    width: "48%",
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  editInput: {
    backgroundColor: "#f8f9fa",
    height: 40,
  },
  divider: {
    marginVertical: 12,
    backgroundColor: "#f0f0f0",
  },
  saveButton: {
    marginTop: 16,
    backgroundColor: "#4ECDC4",
  },
  fitnessStats: {
    marginTop: 8,
  },
  fitnessStat: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  statContent: {
    marginLeft: 12,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
    marginTop: 2,
  },
  editField: {
    marginBottom: 16,
  },
  chipsContainer: {
    marginTop: 8,
  },
  chip: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  selectedChip: {
    backgroundColor: "#4ECDC4",
  },
  chipText: {
    color: "#666",
    fontSize: 14,
  },
  selectedChipText: {
    color: "#fff",
    fontWeight: "500",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingIconContainer: {
    width: 32,
    alignItems: "center",
  },
  settingLabel: {
    fontSize: 14,
    color: "#333",
    marginLeft: 8,
    flex: 1,
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingValue: {
    fontSize: 14,
    color: "#666",
    marginRight: 8,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statCard: {
    width: "48%",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
  },
  statCardValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  statCardLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  statCardSubtitle: {
    fontSize: 10,
    color: "#999",
    marginTop: 2,
  },
  dangerCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#ffebee",
  },
  dangerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  dangerSubtitle: {
    fontSize: 12,
    color: "#666",
    marginBottom: 16,
  },
  dangerButton: {
    marginBottom: 8,
    borderColor: "#FF6B6B",
  },
  deleteButton: {
    borderColor: "#F44336",
  },
});
