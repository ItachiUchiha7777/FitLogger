import * as React from "react";
import { Provider as PaperProvider } from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LogWorkoutScreen from "./components/screens/LogScreen";
import LoginScreen from "./components/screens/LoginScreen";
import RegisterScreen from "./components/screens/RegisterScreen";
import DashboardScreen from "./components/screens/DashboardScreen";
import AddMeasurementScreen from "./components/screens/AddMeasurementScreen";
import ProfileScreen from "./components/screens/ProfileScreen";
import WorkoutHistoryScreen from "./components/screens/WorkoutHistory";
import CaptureScreen from "./components/screens/CaptureScreen";
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ title: "Create Account" }}
          />

          <Stack.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{
              title: "FitLogger",
              headerBackVisible: false,
            }}
          />

          <Stack.Screen
            name="LogWorkout"
            component={LogWorkoutScreen}
            options={{
              title: "Log Workout",
              headerBackVisible: false,
            }}
          />
          <Stack.Screen
            name="AddMeasurement"
            component={AddMeasurementScreen}
            options={{
              title: "Add Measurement",
              headerBackVisible: false,
            }}
          />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              title: "Profile",
              headerBackVisible: false,
            }}
          />
          <Stack.Screen
            name="WorkoutHistory"
            component={WorkoutHistoryScreen}
            options={{
              title: "Workout History",
              headerBackVisible: false,
            }}
          />
          <Stack.Screen
            name="Capture"
            component={CaptureScreen}
            options={{
              title: "Capture Photos",
              headerBackVisible: false,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
