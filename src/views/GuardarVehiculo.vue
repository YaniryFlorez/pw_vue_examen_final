<template>
  <div>
    <h3>VEHICULO</h3>
    <form>
      <div class="datos">
        <label for="token">Token</label>
        <textarea id="token" v-model="token" rows="3"></textarea>
        <label for="marca">Marca</label>
        <input type="text" id="marca" v-model="marca" />
        <label for="modelo">Modelo</label>
        <input type="text" id="modelo" v-model="modelo" />
        <label for="chasis">Chasis</label>
        <input type="text" id="chasis" v-model="chasis" />
        <label for="fechaMatricula">Fecha de matricula</label>
        <input type="date" id="fechaMatricula" v-model="fechaMatricula" />
        <label for="fechaFabricacion">Fecha de fabricación</label>
        <input type="date" id="fechaFabricacion" v-model="fechaFabricacion" />
        <button type="submit" @click.prevent="guardarVehiculo">Guardar</button>
      </div>
      <h3 v-if="vehiculoGuardado">Vehiculo guardado con exito</h3>
    </form>
  </div>
</template>

<script>
import { guardarFachada } from '@/clients/VehiculoClient';

export default {
  data() {
    return {
      token: '',
      marca: '',
      modelo: '',
      chasis: '',
      fechaMatricula: '',
      fechaFabricacion: '',
      vehiculoGuardado: false
    }
  },
  mounted() {
    const tokenGuardado = localStorage.getItem('token');
    if (tokenGuardado) {
      this.token = tokenGuardado;
    }
  },
  methods: {
    async guardarVehiculo() {
      try {
        await guardarFachada({
          marca: this.marca,
          modelo: this.modelo,
          chasis: this.chasis,
          fechaMatricula: this.fechaMatricula,
          fechaFabricacion: this.fechaFabricacion
        });
        this.vehiculoGuardado = true;
        this.limpiarFormulario();
      } catch (error) {
        console.error("Error al guardar vehiculo:", error);
      }
    },
    limpiarFormulario() {
      this.marca = '';
      this.modelo = '';
      this.chasis = '';
      this.fechaMatricula = '';
      this.fechaFabricacion = '';
    }
  }
};
</script>

<style scoped>
div {
  max-width: 600px;
  margin: 30px auto;
  padding: 40px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  font-family: 'Inter', sans-serif;
}

h3 {
  text-align: center;
  margin-bottom: 30px;
  color: #2c3e50;
  font-size: 24px;
  font-weight: 700;
}

.datos {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.datos label {
  font-weight: 600;
  color: #34495e;
  font-size: 14px;
  margin-bottom: 5px;
  display: block;
}

.datos input,
.datos textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #dfe6e9;
  border-radius: 8px;
  font-size: 15px;
  color: #2c3e50;
  background-color: #f9f9f9;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.datos textarea {
  resize: vertical;
  font-family: monospace;
  font-size: 13px;
}

.datos input:focus,
.datos textarea:focus {
  border-color: #6c63ff;
  background-color: #fff;
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.15);
  outline: none;
}

.datos button {
  padding: 12px 24px;
  background: #0088cc;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  margin-top: 10px;
}

.datos button:hover {
  background: #006ba3;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}
</style>

