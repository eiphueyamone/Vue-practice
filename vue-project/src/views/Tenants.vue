<script>
export default {
  data() {
    return {
      tenants: [
        {
          id: 1,
          name: 'Aung Aung',
          unit: 'A101'
        },
        {
          id: 2,
          name: 'Su Su',
          unit: 'B202'
        }
      ]
    }
  }
}
</script>

<template>
  <div>
    <h1 class="text-2xl mb-5">Tenant List</h1>

    <table class="w-full border">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Unit</th>
      </tr>

      <tr v-for="tenant in tenants" :key="tenant.id">
        <td>{{ tenant.id }}</td>
        <td>{{ tenant.name }}</td>
        <td>{{ tenant.unit }}</td>
      </tr>
    </table>
  </div>
</template>