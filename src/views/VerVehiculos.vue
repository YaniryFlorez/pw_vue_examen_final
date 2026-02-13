<template>
  <div>
    <TablaVehiculos />
  </div>
</template>

<script>
import TablaVehiculos from '@/components/TablaVehiculos.vue';

export default {
  components: {
    TablaVehiculos
  }
};
</script>

<style scoped>
div {
  max-width: 900px;
  margin: 30px auto;
  padding: 40px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  font-family: 'Inter', sans-serif;
}
</style>

