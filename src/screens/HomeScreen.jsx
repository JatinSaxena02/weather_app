import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import CityPicker from "../components/CityPicker";
import WeatherCard from "../components/WeatherCard";
import { useWeather } from "../hooks/useWeather";

export default function HomeScreen() {
  const [selectedCity, setSelectedCity] = useState("");
  const { weather, loading, error, getWeather } = useWeather();

  useEffect(() => {
    if (selectedCity) getWeather(selectedCity);
  }, [selectedCity]);

  return (
    <LinearGradient
      colors={["#1a1a6e", "#b21f1f", "#fdbb2d"]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>🌤 Weather App</Text>
          <CityPicker
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
          />

          {loading && (
            <ActivityIndicator
              size="large"
              color="#fff"
              style={{ marginTop: 40 }}
            />
          )}
          {error && <Text style={styles.error}>{error}</Text>}
          {weather && !loading && <WeatherCard weather={weather} />}
          {!weather && !loading && !error && (
            <Text style={styles.hint}>Select a city to see the weather</Text>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingTop: 36,
  },
  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "900",
    marginBottom: 34,
    textAlign: "left",
  },
  error: {
    color: "#ffcccc",
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
  hint: {
    color: "rgba(255,255,255,0.75)",
    marginTop: 58,
    fontSize: 18,
  },
});
