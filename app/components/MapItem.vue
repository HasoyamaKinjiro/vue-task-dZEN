<script setup lang="ts">
import "leaflet/dist/leaflet.css";
import { LMap, LMarker, LPopup, LTileLayer } from "@vue-leaflet/vue-leaflet";

const zoom = ref(13);
const center = ref([50.4501, 30.5234]);
const markerLatLng = ref([50.4501, 30.5234]);
</script>

<template>
  <div class="col-lg-6">
    <div class="card h-100 shadow-sm border-0">
      <div class="card-header bg-white border-bottom-0 p-4">
        <h5 class="card-title mb-0">{{ $t("cardTitleMap") }}</h5>
      </div>
      <div class="card-body p-0">
        <div class="map-container">
          <ClientOnly>
            <l-map
              v-model:zoom="zoom"
              v-model:center="center"
              :use-global-leaflet="false"
            >
              <l-tile-layer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                layer-type="base"
                name="OpenStreetMap"
              ></l-tile-layer>

              <l-marker :lat-lng="markerLatLng">
                <l-popup>
                  <strong class="d-block">{{ $t("popupText") }}</strong>
                  <small>{{ $t("popupSubtitle") }}</small>
                </l-popup>
              </l-marker>
            </l-map>

            <template #fallback>
              <div
                class="d-flex justify-content-center align-items-center h-100 text-muted bg-light"
              >
                {{ $t("loadingMap") }}
              </div>
            </template>
          </ClientOnly>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.map-container {
  height: 350px;
  width: 100%;
  border-bottom-left-radius: var(--bs-card-inner-border-radius);
  border-bottom-right-radius: var(--bs-card-inner-border-radius);
  overflow: hidden;
}
</style>
