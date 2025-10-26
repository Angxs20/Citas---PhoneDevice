import React from "react";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";

export default function Paciente({ item, pacienteEditar, eliminarPaciente }: any) {
  const { paciente, propietario, fecha, id } = item;

  const confirmarEliminar = () => {
    Alert.alert(
      "¿Deseas eliminar este paciente?",
      "No podrás recuperar la información",
      [
        { text: "Cancelar" },
        { text: "Sí, eliminar", onPress: () => eliminarPaciente(id) },
      ]
    );
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Paciente:</Text>
      <Text style={styles.texto}>{paciente}</Text>

      <Text style={styles.label}>Propietario:</Text>
      <Text style={styles.texto}>{propietario}</Text>

      <Text style={styles.label}>Fecha:</Text>
      <Text style={styles.texto}>{fecha}</Text>

      <View style={styles.contenedorBotones}>
        <Pressable
          style={[styles.btn, styles.btnEditar]}
          onPress={() => pacienteEditar(item)}
        >
          <Text style={styles.btnTexto}>Ver Info</Text>
        </Pressable>

        <Pressable
          style={[styles.btn, styles.btnEliminar]}
          onPress={confirmarEliminar}
        >
          <Text style={styles.btnTexto}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: "#FFF",
    padding: 20,
    borderBottomColor: "#94A3B8",
    borderBottomWidth: 1,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 10,
  },
  label: {
    color: "#374151",
    textTransform: "uppercase",
    fontWeight: "700",
    marginBottom: 5,
  },
  texto: {
    color: "#6B7280",
    marginBottom: 10,
    fontSize: 16,
  },
  contenedorBotones: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  btnEditar: {
    backgroundColor: "#F59E0B",
  },
  btnEliminar: {
    backgroundColor: "#EF4444",
  },
  btnTexto: {
    color: "#FFF",
    fontWeight: "900",
    textTransform: "uppercase",
  },
});
