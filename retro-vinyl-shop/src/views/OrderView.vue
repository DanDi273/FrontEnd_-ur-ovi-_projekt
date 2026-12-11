<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useCartStore } from '../stores/cart'
import OrderTable from '../components/OrderTable.vue'
import type { CartItem } from '../types'

const cartStore = useCartStore()

const form = reactive({
  name: '',
  email: '',
  address: '',
  city: '',
  zip: '',
  payment: 'card',
})

const errors = reactive({
  name: '',
  email: '',
  address: '',
  city: '',
  zip: '',
})

const confirmedOrder = ref<{ name: string; items: CartItem[]; total: number } | null>(null)

function validate(): boolean {
  errors.name = form.name.trim().length < 3 ? 'Zadaj meno a priezvisko.' : ''
  errors.email = /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Zadaj platný e-mail.'
  errors.address = form.address.trim().length < 3 ? 'Zadaj adresu.' : ''
  errors.city = form.city.trim().length < 2 ? 'Zadaj mesto.' : ''
  errors.zip = /^\d{3}\s?\d{2}$/.test(form.zip) ? '' : 'PSČ musí mať 5 číslic.'

  return !errors.name && !errors.email && !errors.address && !errors.city && !errors.zip
}

function submitOrder() {
  if (!validate()) return

  confirmedOrder.value = {
    name: form.name,
    items: cartStore.items.map((item) => ({ ...item })),
    total: cartStore.totalPrice,
  }
  cartStore.clearCart()
}
</script>

<template>
  <section>
    <h1>Objednávka</h1>

    <div v-if="confirmedOrder">
      <p class="success">Ďakujeme, {{ confirmedOrder.name }}! Tvoja objednávka bola prijatá.</p>
      <OrderTable :items="confirmedOrder.items" :total="confirmedOrder.total" />
      <p><RouterLink to="/catalog">Pokračovať v nákupe</RouterLink></p>
    </div>

    <p v-else-if="cartStore.items.length === 0">
      Košík je prázdny. <RouterLink to="/catalog">Prejsť do katalógu</RouterLink>
    </p>

    <div v-else class="order">
      <form class="form" novalidate @submit.prevent="submitOrder">
        <label>
          Meno a priezvisko
          <input v-model="form.name" type="text" />
          <span v-if="errors.name" class="error">{{ errors.name }}</span>
        </label>

        <label>
          E-mail
          <input v-model="form.email" type="email" />
          <span v-if="errors.email" class="error">{{ errors.email }}</span>
        </label>

        <label>
          Adresa
          <input v-model="form.address" type="text" />
          <span v-if="errors.address" class="error">{{ errors.address }}</span>
        </label>

        <label>
          Mesto
          <input v-model="form.city" type="text" />
          <span v-if="errors.city" class="error">{{ errors.city }}</span>
        </label>

        <label>
          PSČ
          <input v-model="form.zip" type="text" />
          <span v-if="errors.zip" class="error">{{ errors.zip }}</span>
        </label>

        <label>
          Spôsob platby
          <select v-model="form.payment">
            <option value="card">Kartou</option>
            <option value="transfer">Prevodom</option>
            <option value="cash">Dobierka</option>
          </select>
        </label>

        <button type="submit">Odoslať objednávku</button>
      </form>

      <div class="summary">
        <h2>Súhrn</h2>
        <OrderTable :items="cartStore.items" :total="cartStore.totalPrice" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.order {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
}

.form {
  flex: 1;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.summary {
  flex: 1;
  min-width: 280px;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

input,
select {
  padding: 0.6rem;
  border: 1px solid #222;
}

.error {
  color: #b00020;
  font-size: 0.85rem;
}

.success {
  padding: 1rem;
  background: #e6f4ea;
  border-left: 4px solid #2e7d32;
}

button {
  padding: 0.7rem 1.2rem;
  border: none;
  background: #222;
  color: #f5b301;
  cursor: pointer;
}
</style>