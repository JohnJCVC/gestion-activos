import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import QRCode from "react-native-qrcode-svg";

let nextId = 1; // contador del ID autoincremental

export default function RegistrarEquipoScreen() {
  const [form, setForm] = useState({
    id: "",
    nombreActivo: "",
    marca: "",
    modelo: "",
    numeroSerie: "",
    cpu: "",
    ram: "",
    almacenamiento: "",
    sistemaOperativo: "",
    estado: "",
    asignadoA: "",
    departamento: "",
    fechaCompra: new Date(),
    ultimaRevision: new Date(),
  });

  const [errores, setErrores] = useState({});
  const [mostrarPickerFecha, setMostrarPickerFecha] = useState(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const [qrValue, setQrValue] = useState("");

  // Generar ID automáticamente
  useEffect(() => {
    const nuevoId = `pc-${String(nextId).padStart(3, "0")}`;
    setForm((prev) => ({ ...prev, id: nuevoId }));
  }, []);

  // Validación en tiempo real
  const validarCampo = (campo, valor) => {
    let error = "";
    if (!valor && campo !== "asignadoA") error = "Este campo es obligatorio";

    if (campo === "ram" && valor && !/^\d+\s?(GB|MB)$/i.test(valor))
      error = "Ejemplo: 16 GB o 512 MB";

    if (campo === "almacenamiento" && valor && !/^\d+\s?(GB|TB)$/i.test(valor))
      error = "Ejemplo: 1 TB o 500 GB";

    setErrores((prev) => ({ ...prev, [campo]: error }));
  };

  const handleChange = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    validarCampo(campo, valor);
  };

  const handleSubmit = () => {
    let tieneErrores = false;
    Object.keys(form).forEach((campo) => {
      validarCampo(campo, form[campo]);
      if (!form[campo] && campo !== "asignadoA") tieneErrores = true;
    });

    const erroresActivos = Object.values(errores).filter((e) => e);
    if (erroresActivos.length > 0 || tieneErrores) {
      Alert.alert(
        "Errores de validación",
        "Por favor corrige los errores antes de guardar."
      );
      return;
    }

    const jsonData = JSON.stringify(form, null, 2);
    setQrValue(jsonData);
    setShowQRModal(true);

    // aumentar ID para el siguiente registro
    nextId++;
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: "#f9f9f9" }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 20}
      >
        <ScrollView
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 100,
          }}
        >
          <Text style={styles.titulo}>Registrar nuevo equipo</Text>

          <Text style={styles.label}>ID automático</Text>
          <Text style={[styles.input, { color: "gray" }]}>{form.id}</Text>

          <Text style={styles.label}>Nombre del activo</Text>
          <TextInput
            style={styles.input}
            value={form.nombreActivo}
            onChangeText={(v) => handleChange("nombreActivo", v)}
            placeholder="Ejemplo: Computadora oficina"
          />
          {errores.nombreActivo && <Text style={styles.error}>{errores.nombreActivo}</Text>}

          <Text style={styles.label}>Marca</Text>
          <TextInput
            style={styles.input}
            value={form.marca}
            onChangeText={(v) => handleChange("marca", v)}
            placeholder="Ejemplo: Dell"
          />

          <Text style={styles.label}>Modelo</Text>
          <TextInput
            style={styles.input}
            value={form.modelo}
            onChangeText={(v) => handleChange("modelo", v)}
            placeholder="Ejemplo: OptiPlex 7080"
          />

          <Text style={styles.label}>Número de serie</Text>
          <TextInput
            style={styles.input}
            value={form.numeroSerie}
            onChangeText={(v) => handleChange("numeroSerie", v)}
            placeholder="Ejemplo: DELL7080SYS"
          />

          <Text style={styles.label}>CPU</Text>
          <TextInput
            style={styles.input}
            value={form.cpu}
            onChangeText={(v) => handleChange("cpu", v)}
            placeholder="Ejemplo: Intel Core i7-9700"
          />

          <Text style={styles.label}>RAM</Text>
          <TextInput
            style={styles.input}
            value={form.ram}
            onChangeText={(v) => handleChange("ram", v)}
            placeholder="Ejemplo: 16 GB"
          />
          {errores.ram && <Text style={styles.error}>{errores.ram}</Text>}

          <Text style={styles.label}>Almacenamiento</Text>
          <TextInput
            style={styles.input}
            value={form.almacenamiento}
            onChangeText={(v) => handleChange("almacenamiento", v)}
            placeholder="Ejemplo: 1 TB"
          />
          {errores.almacenamiento && (
            <Text style={styles.error}>{errores.almacenamiento}</Text>
          )}

          <Text style={styles.label}>Sistema operativo</Text>
          <TextInput
            style={styles.input}
            value={form.sistemaOperativo}
            onChangeText={(v) => handleChange("sistemaOperativo", v)}
            placeholder="Ejemplo: Ubuntu 22.04 LTS"
          />

          <Text style={styles.label}>Estado</Text>
          <Picker
            selectedValue={form.estado}
            onValueChange={(v) => handleChange("estado", v)}
            style={styles.picker}
          >
            <Picker.Item label="Selecciona un estado" value="" />
            <Picker.Item label="Disponible" value="Disponible" />
            <Picker.Item label="Dañado" value="Dañado" />
            <Picker.Item label="En reparación" value="En reparación" />
          </Picker>

          <Text style={styles.label}>Departamento</Text>
          <Picker
            selectedValue={form.departamento}
            onValueChange={(v) => handleChange("departamento", v)}
            style={styles.picker}
          >
            <Picker.Item label="Selecciona un departamento" value="" />
            <Picker.Item label="Informática" value="Informática" />
            <Picker.Item label="Contabilidad" value="Contabilidad" />
            <Picker.Item label="Recursos Humanos" value="Recursos Humanos" />
            <Picker.Item label="Mantenimiento" value="Mantenimiento" />
          </Picker>

          <Text style={styles.label}>Fecha de compra</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setMostrarPickerFecha("fechaCompra")}
          >
            <Text>
              {form.fechaCompra.toLocaleDateString()}
            </Text>
          </TouchableOpacity>

          <Text style={styles.label}>Última revisión</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setMostrarPickerFecha("ultimaRevision")}
          >
            <Text>
              {form.ultimaRevision.toLocaleDateString()}
            </Text>
          </TouchableOpacity>

          {mostrarPickerFecha && (
            <DateTimePicker
              value={form[mostrarPickerFecha]}
              mode="date"
              display="calendar"
              onChange={(event, selectedDate) => {
                if (selectedDate) {
                  handleChange(mostrarPickerFecha, selectedDate);
                }
                setMostrarPickerFecha(null);
              }}
            />
          )}

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Guardar equipo</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* MODAL QR */}
        <Modal
          visible={showQRModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowQRModal(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Código QR del equipo</Text>
              {qrValue && <QRCode value={qrValue} size={250} />}
              <TouchableOpacity
                style={[styles.button, { marginTop: 20 }]}
                onPress={() => setShowQRModal(false)}
              >
                <Text style={styles.buttonText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = {
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontWeight: "bold",
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginTop: 5,
    backgroundColor: "#fff",
  },
  picker: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginTop: 5,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
    marginTop: 5,
  },
  button: {
    backgroundColor: "#007AFF",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    fontSize: 12,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
};
