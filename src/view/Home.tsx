import React, { useState } from "react";
import { Text, View, Pressable, StyleSheet, FlatList } from "react-native";
import Formulario from "../components/Formulario";
import Paciente from "../components/Paciente";
import InformacionPaciente from "../components/InformacionPaciente";

export const Home = () => {
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [paciente, setPaciente] = useState<any>({});
  const [modalVisible, setModalVisible] = useState(false);
  const [modalInfoVisible, setModalInfoVisible] = useState(false);

  const cerrarModal = () => setModalVisible(false);
  const cerrarModalInfo = () => setModalInfoVisible(false);

  const pacienteEditar = (pacienteSeleccionado: any) => {
    setPaciente(pacienteSeleccionado);
    setModalInfoVisible(true);
  };

  const eliminarPaciente = (id: number) => {
    setPacientes(pacientes.filter((p) => p.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Administrador de citas</Text>
      <Text style={styles.tituloBold}>Veterinarie</Text>

      {pacientes.length === 0 ? (
        <Text style={styles.noPacientes}>No hay pacientes aún</Text>
      ) : (
        <FlatList
          data={pacientes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Paciente
              item={item}
              pacienteEditar={pacienteEditar}
              eliminarPaciente={eliminarPaciente}
            />
          )}
        />
      )}

      <Pressable style={styles.btnNuevaCita} onPress={() => setModalVisible(true)}>
        <Text style={styles.btnTextoNuevaCita}>Nueva cita</Text>
      </Pressable>

      {modalVisible && (
        <Formulario
          cerrarModal={cerrarModal}
          pacientes={pacientes}
          setPacientes={setPacientes}
          paciente={paciente}
          setPaciente={setPaciente}
        />
      )}

      {modalInfoVisible && (
        <InformacionPaciente
          paciente={paciente}
          cerrarModalInfo={cerrarModalInfo}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F3F4F6",
    flex: 1,
  },
  titulo: {
    textAlign: "center",
    fontSize: 30,
    color: "#374151",
    fontWeight: "600",
  },
  tituloBold: {
    fontWeight: "900",
    color: "#6D28D9",
    textAlign: "center",
  },
  btnNuevaCita: {
    backgroundColor: "#6D28D9",
    padding: 15,
    marginTop: 30,
    marginHorizontal: 20,
    borderRadius: 10,
  },
  btnTextoNuevaCita: {
    textAlign: "center",
    color: "#FFF",
    fontSize: 18,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  noPacientes: {
    marginTop: 40,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "600",
    color: "#374151",
  },
});
