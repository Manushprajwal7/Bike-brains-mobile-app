import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import HomeScreen from "./screens/HomeScreen";
import PostScreen from "./screens/PostScreen";
import SearchScreen from "./screens/SearchScreen";
import NotificationsScreen from "./screens/NotificationsScreen";
import ProfileScreen from "./screens/ProfileScreen";
import OnboardingScreen from "./screens/auth/OnboardingScreen";
import LoginScreen from "./screens/auth/LoginScreen";
import RegisterScreen from "./screens/auth/RegisterScreen";
import ProfileSetupScreen from "./screens/auth/ProfileSetupScreen";
import TabBar from "./components/TabBar";
import { useTheme } from "./lib/theme";
import LiveHelpScreen from "./screens/LiveHelpScreen";
import MarketplaceScreen from "./screens/MarketplaceScreen";
import EventsScreen from "./screens/EventsScreen";
import OBDHelperScreen from "./screens/OBDHelperScreen";
import GroupsScreen from "./screens/GroupsScreen";
import TranslateScreen from "./screens/TranslateScreen";
import RemindersScreen from "./screens/RemindersScreen";
import VisualSearchScreen from "./screens/VisualSearchScreen";
import SettingsScreen from "./screens/SettingsScreen";
import VehicleRegistrationScreen from "./screens/VehicleRegistrationScreen";
import MessagingScreen from "./screens/MessagingScreen";
import HelpSupportScreen from "./screens/HelpSupportScreen";
import AchievementsScreen from "./screens/AchievementsScreen";
import OnboardingFeatureSlides from "./screens/OnboardingFeatureSlides";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const t = useTheme();
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color }) => (
            <>
              <Text style={{ color, fontSize: 20 }}>🏠</Text>
            </>
          ),
        }}
      />
      <Tab.Screen
        name="Post"
        component={PostScreen}
        options={{
          tabBarLabel: "Post",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>➕</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: "Search",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🔍</Text>
          ),
        }}
      />
      {/* Replace Notifications with Messages */}
      <Tab.Screen
        name="Messages"
        component={MessagingScreen}
        options={{
          tabBarLabel: "Messages",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>💬</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function RootStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen
        name="OnboardingFeatures"
        component={OnboardingFeatureSlides}
      />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
      <Stack.Screen name="Main" component={MainTabs} />
      {/* Advanced features */}
      <Stack.Screen
        name="LiveHelp"
        component={LiveHelpScreen}
        options={{ animation: "fade" }}
      />
      <Stack.Screen
        name="Marketplace"
        component={MarketplaceScreen}
        options={{ animation: "slide_from_bottom" }}
      />
      <Stack.Screen name="Events" component={EventsScreen} />
      <Stack.Screen name="OBDHelper" component={OBDHelperScreen} />
      <Stack.Screen name="Groups" component={GroupsScreen} />
      <Stack.Screen name="Translate" component={TranslateScreen} />
      <Stack.Screen name="Reminders" component={RemindersScreen} />
      <Stack.Screen name="VisualSearch" component={VisualSearchScreen} />
      {/* New */}
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen
        name="VehicleRegistration"
        component={VehicleRegistrationScreen}
      />
      <Stack.Screen name="Messaging" component={MessagingScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
      <Stack.Screen name="Achievements" component={AchievementsScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const t = useTheme();
  return (
    <SafeAreaProvider
      style={[styles.container, { backgroundColor: t.colors.background }]}
    >
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    userSelect: "none",
  },
});
