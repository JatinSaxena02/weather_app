import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function WeatherCard({ weather }) {
  if (!weather || !weather.current || !weather.location) return null;
  const { current, location } = weather;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>
        {location.name}, {location.country}
      </Text>
      <Text style={styles.temp}>{Math.round(current.temperature)}°C</Text>
      <Text style={styles.desc}>{current.weather_descriptions[0]}</Text>

      <View style={styles.row}>
        <Detail
          label="Feels Like"
          value={`${Math.round(current.feelslike)}°C`}
        />
        <Detail label="Humidity" value={`${current.humidity}%`} />
        <Detail label="Wind" value={`${current.wind_speed} m/s`} />
      </View>

      <View style={styles.row}>
        <Detail label="Pressure" value={`${current.pressure} hPa`} />
      </View>
    </View>
  );
}

function Detail({ label, value }) {
  return (
    <View style={styles.detail}>
      <Text style={styles.detailVal}>{value}</Text>
      <Text style={styles.detailLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  city: { color: "#fff", fontSize: 22, fontWeight: "700" },
  icon: { width: 100, height: 100 },
  temp: { color: "#fff", fontSize: 64, fontWeight: "800", marginTop: -10 },
  desc: {
    color: "#dde",
    fontSize: 18,
    textTransform: "capitalize",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 10,
  },
  detail: { alignItems: "center" },
  detailVal: { color: "#fff", fontSize: 16, fontWeight: "600" },
  detailLabel: { color: "#cce", fontSize: 12 },
});
