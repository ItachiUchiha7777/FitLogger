import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Alert,
} from "react-native";
import {
  Text,
  Button,
  Card,
  Chip,
  IconButton,
  Divider,
  ProgressBar,
  SegmentedButtons,
} from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import DateTimePicker from "@react-native-community/datetimepicker";

const { width } = Dimensions.get("window");

export default function AddMeasurementScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [unitSystem, setUnitSystem] = useState("metric"); // 'metric' or 'imperial'
  const [measurements, setMeasurements] = useState({
    weight: "",
    neck: "",
    chest: "",
    waist: "",
    hips: "",
    leftBicep: "",
    rightBicep: "",
    leftForearm: "",
    rightForearm: "",
    leftThigh: "",
    rightThigh: "",
    leftCalf: "",
    rightCalf: "",
    bodyFat: "",
    notes: "",
  });

  const [previousMeasurements, setPreviousMeasurements] = useState({
    weight: { value: 75.5, date: "2024-01-15", trend: -0.5 },
    chest: { value: 102, date: "2024-01-15", trend: +1 },
    waist: { value: 86, date: "2024-01-15", trend: -2 },
  });

  const measurementCategories = [
    {
      id: "weight",
      title: "Weight & Body Fat",
      icon: "scale-bathroom",
      color: "#FF6B6B",
      fields: ["weight", "bodyFat"],
    },
    {
      id: "upper",
      title: "Upper Body",
      icon: "human-male",
      color: "#4ECDC4",
      fields: [
        "neck",
        "chest",
        "leftBicep",
        "rightBicep",
        "leftForearm",
        "rightForearm",
      ],
    },
    {
      id: "core",
      title: "Core",
      icon: "human-male-height",
      color: "#FFD166",
      fields: ["waist", "hips"],
    },
    {
      id: "lower",
      title: "Lower Body",
      icon: "run",
      color: "#95E1D3",
      fields: ["leftThigh", "rightThigh", "leftCalf", "rightCalf"],
    },
  ];

  const measurementFields = [
    {
      id: "weight",
      label: "Body Weight",
      icon: "scale-bathroom",
      placeholder: unitSystem === "metric" ? "75.5" : "166.5",
      unit: unitSystem === "metric" ? "kg" : "lbs",
      category: "weight",
      required: true,
    },
    {
      id: "bodyFat",
      label: "Body Fat %",
      icon: "percent",
      placeholder: "18.5",
      unit: "%",
      category: "weight",
    },
    {
      id: "neck",
      label: "Neck",
      icon: "human-male",
      placeholder: unitSystem === "metric" ? "38" : "15",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "upper",
    },
    {
      id: "chest",
      label: "Chest",
      icon: "human-male-height",
      placeholder: unitSystem === "metric" ? "102" : "40",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "upper",
    },
    {
      id: "leftBicep",
      label: "Left Bicep",
      icon: "arm-flex",
      placeholder: unitSystem === "metric" ? "38" : "15",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "upper",
    },
    {
      id: "rightBicep",
      label: "Right Bicep",
      icon: "arm-flex-outline",
      placeholder: unitSystem === "metric" ? "38" : "15",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "upper",
    },
    {
      id: "leftForearm",
      label: "Left Forearm",
      icon: "arm-flex",
      placeholder: unitSystem === "metric" ? "30" : "12",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "upper",
    },
    {
      id: "rightForearm",
      label: "Right Forearm",
      icon: "arm-flex-outline",
      placeholder: unitSystem === "metric" ? "30" : "12",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "upper",
    },
    {
      id: "waist",
      label: "Waist",
      icon: "human-male",
      placeholder: unitSystem === "metric" ? "86" : "34",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "core",
      required: true,
    },
    {
      id: "hips",
      label: "Hips",
      icon: "human-male-height",
      placeholder: unitSystem === "metric" ? "95" : "37",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "core",
    },
    {
      id: "leftThigh",
      label: "Left Thigh",
      icon: "run",
      placeholder: unitSystem === "metric" ? "58" : "23",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "lower",
    },
    {
      id: "rightThigh",
      label: "Right Thigh",
      icon: "run-fast",
      placeholder: unitSystem === "metric" ? "58" : "23",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "lower",
    },
    {
      id: "leftCalf",
      label: "Left Calf",
      icon: "human-running",
      placeholder: unitSystem === "metric" ? "38" : "15",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "lower",
    },
    {
      id: "rightCalf",
      label: "Right Calf",
      icon: "human-running-fast",
      placeholder: unitSystem === "metric" ? "38" : "15",
      unit: unitSystem === "metric" ? "cm" : "in",
      category: "lower",
    },
  ];

  useEffect(() => {
    // Update placeholders when unit system changes
    const updatedFields = measurementFields.map((field) => ({
      ...field,
      placeholder: getPlaceholderForField(field.id),
      unit: getUnitForField(field.id),
    }));
  }, [unitSystem]);

  const getPlaceholderForField = (fieldId) => {
    const defaultValues = {
      weight: unitSystem === "metric" ? "75.5" : "166.5",
      neck: unitSystem === "metric" ? "38" : "15",
      chest: unitSystem === "metric" ? "102" : "40",
      waist: unitSystem === "metric" ? "86" : "34",
      hips: unitSystem === "metric" ? "95" : "37",
      leftBicep: unitSystem === "metric" ? "38" : "15",
      rightBicep: unitSystem === "metric" ? "38" : "15",
      leftForearm: unitSystem === "metric" ? "30" : "12",
      rightForearm: unitSystem === "metric" ? "30" : "12",
      leftThigh: unitSystem === "metric" ? "58" : "23",
      rightThigh: unitSystem === "metric" ? "58" : "23",
      leftCalf: unitSystem === "metric" ? "38" : "15",
      rightCalf: unitSystem === "metric" ? "38" : "15",
      bodyFat: "18.5",
    };
    return defaultValues[fieldId] || "";
  };

  const getUnitForField = (fieldId) => {
    if (fieldId === "bodyFat") return "%";
    if (fieldId === "weight") return unitSystem === "metric" ? "kg" : "lbs";
    return unitSystem === "metric" ? "cm" : "in";
  };

  const handleMeasurementChange = (field, value) => {
    // Allow only numbers and one decimal point
    const numericValue = value.replace(/[^0-9.]/g, "");
    const decimalCount = (numericValue.match(/\./g) || []).length;
    const finalValue =
      decimalCount > 1 ? numericValue.slice(0, -1) : numericValue;

    setMeasurements({
      ...measurements,
      [field]: finalValue,
    });
  };

  const handleSaveMeasurement = () => {
    // Validate required fields
    if (!measurements.weight || !measurements.waist) {
      Alert.alert(
        "Required Fields",
        "Please fill in at least Weight and Waist measurements.",
        [{ text: "OK" }],
      );
      return;
    }

    const measurementData = {
      date: selectedDate.toISOString(),
      unitSystem,
      measurements,
      notes: measurements.notes,
    };

    console.log("Saving measurements:", measurementData);

    // Here you would save to your backend
    Alert.alert("Success", "Measurements saved successfully!", [
      {
        text: "OK",
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  const handleQuickFill = (category) => {
    const categoryFields =
      measurementCategories.find((c) => c.id === category)?.fields || [];
    const updatedMeasurements = { ...measurements };

    categoryFields.forEach((field) => {
      if (!updatedMeasurements[field]) {
        updatedMeasurements[field] = getPlaceholderForField(field);
      }
    });

    setMeasurements(updatedMeasurements);
    Alert.alert(
      "Quick Fill",
      `${category.charAt(0).toUpperCase() + category.slice(1)} measurements filled with sample values.`,
    );
  };

  const handleCopyPrevious = () => {
    const updatedMeasurements = { ...measurements };
    Object.keys(previousMeasurements).forEach((field) => {
      updatedMeasurements[field] = previousMeasurements[field].value.toString();
    });
    setMeasurements(updatedMeasurements);
    Alert.alert("Copied", "Previous measurements copied to current form.");
  };

  const MeasurementField = ({ field }) => {
    const previous = previousMeasurements[field.id];
    const currentValue = measurements[field.id];
    const hasPrevious = previous && currentValue;
    const difference = hasPrevious
      ? (parseFloat(currentValue) - previous.value).toFixed(1)
      : null;

    return (
      <View style={styles.fieldContainer}>
        <View style={styles.fieldHeader}>
          <Icon name={field.icon} size={20} color="#666" />
          <Text style={styles.fieldLabel}>{field.label}</Text>
          {field.required && <Text style={styles.requiredStar}>*</Text>}
        </View>

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder={field.placeholder}
            value={measurements[field.id]}
            onChangeText={(value) => handleMeasurementChange(field.id, value)}
            keyboardType="numeric"
          />
          <Text style={styles.unit}>{field.unit}</Text>
        </View>

        {hasPrevious && difference !== "0.0" && (
          <View
            style={[
              styles.trendIndicator,
              {
                backgroundColor:
                  parseFloat(difference) > 0 ? "#4CAF5020" : "#F4433620",
              },
            ]}
          >
            <Icon
              name={parseFloat(difference) > 0 ? "arrow-up" : "arrow-down"}
              size={12}
              color={parseFloat(difference) > 0 ? "#4CAF50" : "#F44336"}
            />
            <Text
              style={[
                styles.trendText,
                { color: parseFloat(difference) > 0 ? "#4CAF50" : "#F44336" },
              ]}
            >
              {Math.abs(parseFloat(difference))} {field.unit}
            </Text>
          </View>
        )}
      </View>
    );
  };

  const MeasurementCategory = ({ category }) => (
    <Card style={styles.categoryCard}>
      <Card.Content>
        <View style={styles.categoryHeader}>
          <View
            style={[
              styles.categoryIcon,
              { backgroundColor: category.color + "20" },
            ]}
          >
            <Icon name={category.icon} size={24} color={category.color} />
          </View>
          <View style={styles.categoryTitleContainer}>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <Text style={styles.categorySubtitle}>
              {category.fields.length} measurements
            </Text>
          </View>
          <Button
            mode="outlined"
            compact
            onPress={() => handleQuickFill(category.id)}
            style={styles.quickFillButton}
          >
            Quick Fill
          </Button>
        </View>

        <View style={styles.fieldsGrid}>
          {measurementFields
            .filter((field) => field.category === category.id)
            .map((field) => (
              <MeasurementField key={field.id} field={field} />
            ))}
        </View>
      </Card.Content>
    </Card>
  );

  const getCompletionPercentage = () => {
    const totalFields = measurementFields.filter((f) => f.required).length;
    const filledFields = measurementFields
      .filter((f) => f.required)
      .filter(
        (f) => measurements[f.id] && measurements[f.id].trim() !== "",
      ).length;
    return (filledFields / totalFields) * 100;
  };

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
          <Text style={styles.headerTitle}>Add Measurements</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Progress Indicator */}
        <Card style={styles.progressCard}>
          <Card.Content>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Form Completion</Text>
              <Text style={styles.progressPercentage}>
                {Math.round(getCompletionPercentage())}%
              </Text>
            </View>
            <ProgressBar
              progress={getCompletionPercentage() / 100}
              color="#4ECDC4"
              style={styles.progressBar}
            />
            <Text style={styles.progressText}>
              Fill in required fields (*) to save measurements
            </Text>
          </Card.Content>
        </Card>

        {/* Date & Unit Selection */}
        <Card style={styles.settingsCard}>
          <Card.Content>
            <View style={styles.settingsRow}>
              <View style={styles.dateContainer}>
                <Text style={styles.settingsLabel}>Measurement Date</Text>
                <TouchableOpacity
                  style={styles.dateButton}
                  onPress={() => setShowDatePicker(true)}
                >
                  <Icon name="calendar" size={20} color="#4ECDC4" />
                  <Text style={styles.dateText}>
                    {selectedDate.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </Text>
                  <Icon name="chevron-down" size={20} color="#666" />
                </TouchableOpacity>
              </View>

              <View style={styles.unitContainer}>
                <Text style={styles.settingsLabel}>Unit System</Text>
                <SegmentedButtons
                  value={unitSystem}
                  onValueChange={setUnitSystem}
                  buttons={[
                    { value: "metric", label: "Metric", icon: "ruler" },
                    {
                      value: "imperial",
                      label: "Imperial",
                      icon: "ruler-square",
                    },
                  ]}
                  style={styles.segmentedButtons}
                />
              </View>
            </View>

            <View style={styles.actionButtons}>
              <Button
                mode="outlined"
                icon="content-copy"
                onPress={handleCopyPrevious}
                style={styles.actionButton}
              >
                Copy Previous
              </Button>
              <Button
                mode="outlined"
                icon="autorenew"
                onPress={() =>
                  setMeasurements({
                    weight: "",
                    neck: "",
                    chest: "",
                    waist: "",
                    hips: "",
                    leftBicep: "",
                    rightBicep: "",
                    leftForearm: "",
                    rightForearm: "",
                    leftThigh: "",
                    rightThigh: "",
                    leftCalf: "",
                    rightCalf: "",
                    bodyFat: "",
                    notes: "",
                  })
                }
                style={styles.actionButton}
              >
                Clear All
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Measurement Categories */}
        {measurementCategories.map((category) => (
          <MeasurementCategory key={category.id} category={category} />
        ))}

        {/* Notes Section */}
        <Card style={styles.notesCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Notes</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Add any notes about your measurements (e.g., morning fasted, post-workout, etc.)"
              value={measurements.notes}
              onChangeText={(text) =>
                setMeasurements({ ...measurements, notes: text })
              }
              multiline
              numberOfLines={4}
            />
          </Card.Content>
        </Card>

        {/* Quick Stats Preview */}
        {measurements.weight && measurements.waist && (
          <Card style={styles.statsCard}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Quick Stats</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{measurements.weight}</Text>
                  <Text style={styles.statLabel}>Weight</Text>
                  <Text style={styles.statUnit}>
                    {getUnitForField("weight")}
                  </Text>
                </View>
                {measurements.chest && (
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>{measurements.chest}</Text>
                    <Text style={styles.statLabel}>Chest</Text>
                    <Text style={styles.statUnit}>
                      {getUnitForField("chest")}
                    </Text>
                  </View>
                )}
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{measurements.waist}</Text>
                  <Text style={styles.statLabel}>Waist</Text>
                  <Text style={styles.statUnit}>
                    {getUnitForField("waist")}
                  </Text>
                </View>
                {measurements.bodyFat && (
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>{measurements.bodyFat}</Text>
                    <Text style={styles.statLabel}>Body Fat</Text>
                    <Text style={styles.statUnit}>%</Text>
                  </View>
                )}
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
          onPress={handleSaveMeasurement}
          disabled={getCompletionPercentage() < 100}
        >
          Save Measurements
        </Button>
      </View>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="default"
          maximumDate={new Date()}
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
  progressCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4ECDC4",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    marginBottom: 8,
  },
  progressText: {
    fontSize: 12,
    color: "#666",
  },
  settingsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  settingsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  dateContainer: {
    flex: 1,
    marginRight: 8,
  },
  unitContainer: {
    flex: 1,
    marginLeft: 8,
  },
  settingsLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginBottom: 8,
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  dateText: {
    flex: 1,
    fontSize: 14,
    color: "#333",
    marginLeft: 8,
    marginRight: 8,
  },
  segmentedButtons: {
    height: 40,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  categoryCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  categoryTitleContainer: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  categorySubtitle: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  quickFillButton: {
    borderColor: "#4ECDC4",
  },
  fieldsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  fieldContainer: {
    width: (width - 64) / 2,
    marginBottom: 16,
  },
  fieldHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
    marginLeft: 6,
    flex: 1,
  },
  requiredStar: {
    color: "#FF6B6B",
    fontSize: 16,
    marginLeft: 2,
  },
  inputWrapper: {
    position: "relative",
  },
  input: {
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#333",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    paddingRight: 40,
  },
  unit: {
    position: "absolute",
    right: 12,
    top: 10,
    fontSize: 14,
    color: "#666",
  },
  trendIndicator: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  trendText: {
    fontSize: 11,
    fontWeight: "500",
    marginLeft: 4,
  },
  notesCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  notesInput: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: "#333",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    minHeight: 100,
    textAlignVertical: "top",
  },
  statsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statItem: {
    width: (width - 64) / 2,
    alignItems: "center",
    paddingVertical: 12,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    marginBottom: 12,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  statUnit: {
    fontSize: 11,
    color: "#999",
    marginTop: 2,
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
});
