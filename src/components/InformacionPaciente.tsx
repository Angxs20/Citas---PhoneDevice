import React from "react";
import { Modal, Text, View, Pressable, StyleSheet, ScrollView } from "react-native";

export default function InformacionPaciente({ paciente, cerrarModalInfo }: any) {
  if (!paciente) return null;

  return (
    <Modal animationType="slide" visible={true}>
      <ScrollView style={styles.contenido}>
        <Text style={styles.titulo}>Información del paciente</Text>

        <Text style={styles.label}>Nombre:</Text>
        <Text style={styles.texto}>{paciente.paciente}</Text>

        <Text style={styles.label}>Propietario:</Text>
        <Text style={styles.texto}>{paciente.propietario}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.texto}>{paciente.email}</Text>

        <Text style={styles.label}>Teléfono:</Text>
        <Text style={styles.texto}>{paciente.telefono}</Text>

        <Text style={styles.label}>Fecha:</Text>
        <Text style={styles.texto}>{paciente.fecha}</Text>

        <Text style={styles.label}>Síntomas:</Text>
        <Text style={styles.texto}>{paciente.sintomas}</Text>

        <Pressable style={styles.btnCerrar} onPress={cerrarModalInfo}>
          <Text style={styles.btnCerrarTexto}>Cerrar</Text>
        </Pressable>
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  contenido: {
    flex: 1,
    backgroundColor: "#6D28D9",
    padding: 30,
  },
  titulo: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 30,
  },
  label: {
    color: "#FFF",
    fontWeight: "700",
    marginTop: 20,
  },
  texto: {
    color: "#E5E7EB",
    fontSize: 18,
  },
  btnCerrar: {
    marginTop: 40,
    backgroundColor: "#F59E0B",
    padding: 15,
    borderRadius: 10,
  },
  btnCerrarTexto: {
    color: "#5827A4",
    fontWeight: "900",
    fontSize: 16,
    textAlign: "center",
  },
});
