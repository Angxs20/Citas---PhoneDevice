import React, { useState } from "react";
import { Modal, View, Text, TextInput, Pressable, StyleSheet, ScrollView } from "react-native";

export default function Formulario({
  cerrarModal,
  pacientes,
  setPacientes,
}: any) {
  const [paciente, setPaciente] = useState("");
  const [propietario, setPropietario] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fecha, setFecha] = useState("");
  const [sintomas, setSintomas] = useState("");

  const handleCita = () => {
    const nuevoPaciente = {
      id: Date.now(),
      paciente,
      propietario,
      email,
      telefono,
      fecha,
      sintomas,
    };

    setPacientes([nuevoPaciente, ...pacientes]);
    cerrarModal();

    // limpiar
    setPaciente("");
    setPropietario("");
    setEmail("");
    setTelefono("");
    setFecha("");
    setSintomas("");
  };

  return (
    <Modal animationType="slide">
      <ScrollView style={styles.contenido}>
        <Text style={styles.titulo}>Nueva {""}
          <Text style={styles.tituloBold}>Cita</Text>
        </Text>

        <Pressable style={styles.btnCancelar} onPress={cerrarModal}>
          <Text style={styles.btnCancelarTexto}>X Cerrar</Text>
        </Pressable>

        <View style={styles.campo}>
          <Text style={styles.label}>Nombre Paciente</Text>
          <TextInput
            style={styles.input}
            value={paciente}
            onChangeText={setPaciente}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Nombre Propietario</Text>
          <TextInput
            style={styles.input}
            value={propietario}
            onChangeText={setPropietario}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Email Propietario</Text>
          <TextInput
            style={styles.input}
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Teléfono Propietario</Text>
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            value={telefono}
            onChangeText={setTelefono}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Fecha Alta</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            value={fecha}
            onChangeText={setFecha}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Síntomas</Text>
          <TextInput
            style={[styles.input, { height: 100 }]}
            multiline
            value={sintomas}
            onChangeText={setSintomas}
          />
        </View>

        <Pressable style={styles.btnNuevaCita} onPress={handleCita}>
          <Text style={styles.btnNuevaCitaTexto}>Guardar Cita</Text>
        </Pressable>
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  contenido: {
    backgroundColor: "#6D28D9",
    flex: 1,
    padding: 20,
  },
  titulo: {
    textAlign: "center",
    fontSize: 28,
    color: "#FFF",
  },
  tituloBold: {
    fontWeight: "900",
  },
  btnCancelar: {
    backgroundColor: "#5827A4",
    marginVertical: 20,
    padding: 10,
    borderRadius: 10,
  },
  btnCancelarTexto: {
    color: "#FFF",
    fontWeight: "900",
    textAlign: "center",
  },
  campo: {
    marginBottom: 10,
  },
  label: {
    color: "#FFF",
    fontWeight: "700",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#FFF",
    padding: 10,
    borderRadius: 10,
  },
  btnNuevaCita: {
    backgroundColor: "#F59E0B",
    padding: 15,
    borderRadius: 10,
    marginVertical: 30,
  },
  btnNuevaCitaTexto: {
    color: "#5827A4",
    fontWeight: "900",
    textAlign: "center",
    textTransform: "uppercase",
    fontSize: 16,
  },
});
