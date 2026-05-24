<!-- <script setup>
// import Hello from './components/Hello.vue'  
//import Rendering from './components/Rendering.vue'
//import Attribute from './components/AttributeBindings.vue'
//import Event from './components/Event.vue'
//import Form from './components/Form.vue'
//import Conditional from './components/Conditional.vue'
//import List from './components/List.vue'
//import Conditional from './components/Conditional.vue'
//import Conditional from './components/Conditional.vue'
//import Computed from'./components/Computed.vue'
//import Life from'./components/LifeCycle.vue'
//import Watch from'./components/Watcher.vue'
//import component from'./components/Component.vue'
//import Props from'./components/Props.vue'
//import Emits from'./components/Emits.vue'
//import Slots from'./components/slots.vue'
import congra from'./components/congra.vue'
</script>
<template>
  <Hello />
  <Rendering />
  <Attribute />
  <Event />
  <Form />
  <Conditional />
  <List/>
  <Computed/>
  <Life/>
  <Watch/>
  <component/>
  <Props/>
  <Emits/>
  <Slots/>
  <congra/>
</template> -->
<script setup>
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar.vue'
</script>

<template>
  <div class="d-flex bg-light min-vh-100">

    <Sidebar />

    <div class="flex-grow-1 p-4">

      <Navbar />

      <div class="mt-4">
        <router-view />
      </div>

    </div>

  </div>
</template>
