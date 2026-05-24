<script>
export default {
  data() {
    return {
      units: [
        {
          id: 1,
          unit: 'A101',
          floor: 1,
          status: 'Occupied'
        },
        {
          id: 2,
          unit: 'B202',
          floor: 2,
          status: 'Vacant'
        }
      ]
    }
  }
}
</script>

<template>
  <div>

    <h1 class="fw-bold mb-4">
      Units
    </h1>

    <table class="table table-bordered table-hover bg-white shadow">

      <thead class="table-dark">

        <tr>
          <th>ID</th>
          <th>Unit</th>
          <th>Floor</th>
          <th>Status</th>
        </tr>

      </thead>

      <tbody>

        <tr
          v-for="unit in units"
          :key="unit.id"
        >
          <td>{{ unit.id }}</td>
          <td>{{ unit.unit }}</td>
          <td>{{ unit.floor }}</td>
          <td>{{ unit.status }}</td>
        </tr>

      </tbody>

    </table>

  </div>
</template>