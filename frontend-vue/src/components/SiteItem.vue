<script setup>

  //Определяем входные данные (что этот компонент принимает от родителя)
  defineProps({
    site: {
      type: Object,
      required: true
    }
  })

</script>

<template>
  <li :class="['site-item', `status-${site.status}`]">
    <div class="info">
      <span class="url">{{ site.url }}</span>
      <span class="status-text">{{ site.status.toUpperCase() }}</span>
    </div>
  </li>

</template>

<style scoped>
.info {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.site-item {
  width: 100%;
  display: flex;
  justify-content: space-between;

  border: 2px solid #efefef;
  padding: 5px;
  margin: 0 auto 7px auto;
  border-radius: 10px;

}



.status-online { border-left-color: #6bac3b; color: #6bac3b; }
.status-offline {border-left-color: #ff4b4b; color: #ff4b4b; }
.status-pending {border-left-color: #FF814B; color: #FF814B; }
.url { font-weight: 500; }
.status-text { font-size: 0.8rem; opacity: 0.8; }
</style>