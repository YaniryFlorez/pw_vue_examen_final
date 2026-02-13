<template>
  <div class="container">
    <h2>Lista de Vehículos</h2>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Marca</th>
          <th>Chasis</th>
          <th>Fecha matrícula</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="vehiculo in vehiculos" :key="vehiculo.id">
          <td>{{ vehiculo.id }}</td>
          <td>{{ vehiculo.marca }}</td>
          <td>{{ vehiculo.chasis }}</td>
          <td>{{ vehiculo.fechaMatricula }}</td>
          <td>
            <button class="btn-borrar" @click="eliminarVehiculo(vehiculo.id)">Borrar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { mostrarTodosFachada, borrarFachada } from "@/clients/VehiculoClient";

export default {
  data() {
    return {
      vehiculos: []
    };
  },
  mounted() {
    this.buscarTodos();
  },
  methods: {
    async buscarTodos() {
      try {
        const respuesta = await mostrarTodosFachada();
        console.log("Todos:", respuesta);
        this.vehiculos = respuesta;
      } catch (error) {
        console.error("Error al buscar todos:", error);
      }
    },
    async eliminarVehiculo(id) {
      try {
        await borrarFachada(id);
        await this.buscarTodos();
      } catch (error) {
        console.error("Error al eliminar vehiculo:", error);
      }
    }
  }
};
</script>

<style scoped>
.container {
  padding: 20px;
  align-content: center;
}

h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
} 

th, td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
}

th {
  background-color: #2196F3;
  color: white;
  font-weight: bold;
}

tbody tr:nth-child(even) {
  background-color: #f9f9f9;
}

.btn-borrar {
  padding: 8px 16px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.btn-borrar:hover {
  background: #c0392b;
}
</style>
