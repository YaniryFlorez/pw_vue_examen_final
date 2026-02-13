<template>
  <div class="formulario-container">
    <h2>VEHICULO</h2>
    
    <div v-if="mensajeExito" class="mensaje-exito">
      {{ mensajeExito }}
    </div>

    <form @submit.prevent="guardar">
      <div class="form-group">
        <label>Token</label>
        <textarea v-model="token" rows="4" placeholder="Ingresa el token JWT"></textarea>
      </div>

      <div class="form-group">
        <label>Marca</label>
        <input type="text" v-model="vehiculo.marca" required>
      </div>

      <div class="form-group">
        <label>Modelo</label>
        <input type="text" v-model="vehiculo.modelo" required>
      </div>

      <div class="form-group">
        <label>Chasis</label>
        <input type="text" v-model="vehiculo.chasis" required>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Fecha de matrícula</label>
          <input type="date" v-model="vehiculo.fechaMatricula" required>
        </div>

        <div class="form-group">
          <label>Fecha de fabricación</label>
          <input type="date" v-model="vehiculo.fechaFabricacion" required>
        </div>
      </div>

      <button type="submit" class="btn-guardar">Guardar</button>
    </form>
  </div>
</template>

<script>
import VehiculoClient from '@/clients/VehiculoClient';

export default {
  name: 'FormularioVehiculo',
  data() {
    return {
      token: '',
      vehiculo: {
        marca: '',
        modelo: '',
        chasis: '',
        fechaMatricula: '',
        fechaFabricacion: ''
      },
      mensajeExito: '',
      timerId: null
    };
  },
  methods: {
    async guardar() {
      try {
        VehiculoClient.setToken(this.token);
        await VehiculoClient.guardarVehiculo(this.vehiculo);
        
        this.mostrarMensajeExito();
        this.limpiarFormulario();
      } catch (error) {
        alert('Error al guardar el vehículo');
      }
    },
    mostrarMensajeExito() {
      this.mensajeExito = 'Vehículo guardado exitosamente';
      
      if (this.timerId) {
        clearTimeout(this.timerId);
      }
      
      this.timerId = setTimeout(() => {
        this.mensajeExito = '';
      }, 5000);
    },
    limpiarFormulario() {
      this.vehiculo = {
        marca: '',
        modelo: '',
        chasis: '',
        fechaMatricula: '',
        fechaFabricacion: ''
      };
    }
  },
  beforeUnmount() {
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
  }
};
</script>

<style scoped>
.formulario-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 30px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h2 {
  color: #2c5aa0;
  text-align: center;
  margin-bottom: 30px;
  font-size: 24px;
  font-weight: bold;
}

.mensaje-exito {
  background: #4CAF50;
  color: white;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  color: #2c5aa0;
  margin-bottom: 5px;
  font-size: 14px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group textarea {
  resize: vertical;
  font-family: monospace;
}

.form-row {
  display: flex;
  gap: 15px;
}

.form-row .form-group {
  flex: 1;
}

.btn-guardar {
  width: 100%;
  padding: 12px;
  background: #00a2e8;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-guardar:hover {
  background: #0081c9;
}
</style>
