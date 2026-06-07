import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { CITIES } from "../constants/cities";

export default function CityPicker({ selectedCity, onCityChange }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select a City</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={selectedCity}
          onValueChange={onCityChange}
          style={styles.picker}
          dropdownIconColor="#fff"
        >
          <Picker.Item label="-- Choose a city --" value="" color="#999" />
          {CITIES.map((city) => (
            <Picker.Item
              key={city.value}
              label={city.label}
              value={city.value}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 12,
    fontWeight: "700",
  },
  pickerWrapper: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
  },
  picker: {
    color: "#111",
    height: 64,
  },
});
