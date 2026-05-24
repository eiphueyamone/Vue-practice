<template>
  <div
    class="bg-dark text-white p-4"
    style="width: 260px; min-height: 100vh;"
  >

    <h2 class="text-center mb-5">
      MTBMS
    </h2>

    <ul class="nav flex-column">

      <li class="nav-item mb-3">
        <router-link
          to="/"
          class="nav-link text-white"
        >
          Dashboard
        </router-link>
      </li>

      <li class="nav-item mb-3">
        <router-link
          to="/tenants"
          class="nav-link text-white"
        >
          Tenants
        </router-link>
      </li>

      <li class="nav-item mb-3">
        <router-link
          to="/units"
          class="nav-link text-white"
        >
          Units
        </router-link>
      </li>

      <li class="nav-item mb-3">
        <router-link
          to="/payments"
          class="nav-link text-white"
        >
          Payments
        </router-link>
      </li>

    </ul>

  </div>
</template>