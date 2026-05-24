<script>
export default {
  data() {
    return {
      payments: [
        {
          id: 1,
          tenant: 'Aung Aung',
          amount: 200000,
          status: 'Paid'
        },
        {
          id: 2,
          tenant: 'Su Su',
          amount: 150000,
          status: 'Pending'
        }
      ]
    }
  }
}
</script>

<template>
  <div>

    <h1 class="fw-bold mb-4">
      Payments
    </h1>

    <table class="table table-striped table-bordered shadow bg-white">

      <thead class="table-primary">

        <tr>
          <th>ID</th>
          <th>Tenant</th>
          <th>Amount</th>
          <th>Status</th>
        </tr>

      </thead>

      <tbody>

        <tr
          v-for="payment in payments"
          :key="payment.id"
        >
          <td>{{ payment.id }}</td>
          <td>{{ payment.tenant }}</td>
          <td>{{ payment.amount }} MMK</td>
          <td>{{ payment.status }}</td>
        </tr>

      </tbody>

    </table>

  </div>
</template>